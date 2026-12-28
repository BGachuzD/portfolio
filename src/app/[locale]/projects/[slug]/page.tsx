import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getTranslations, setRequestLocale} from 'next-intl/server';

import Award from '@/components/award';
import Header from '@/components/header';
import ProjectVisual from '@/components/project-visual';
import {projects} from '@/content/projects';
import type {Locale} from '@/content/types';
import {getNextProject, getProjectBySlug, projectName} from '@/lib/content';

type Props = {params: Promise<{locale: Locale; slug: string}>};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, slug} = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const path = `/projects/${slug}`;

  return {
    title: projectName(project, locale),
    description: project.summary[locale],
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {es: `/es${path}`, en: `/en${path}`, 'x-default': `/es${path}`}
    },
    openGraph: {
      title: projectName(project, locale),
      description: project.summary[locale],
      url: `/${locale}${path}`,
      images: [{url: '/images/og.png', width: 1200, height: 630, alt: projectName(project, locale)}]
    }
  };
}

export default async function ProjectPage({params}: Props) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations({locale, namespace: 'projects'});
  const next = getNextProject(slug);
  const wrap = 'mx-auto max-w-324 px-5 sm:px-8';

  return (
    <>
      <Header locale={locale} />
      <main id="content">
        <div className={`${wrap} pt-14 pb-16 sm:pt-20`}>
          <h1 className="display text-[clamp(2.75rem,8vw,7rem)]">{projectName(project, locale)}</h1>
          <p className="mt-4 text-xl font-semibold text-accent">{project.kind[locale]}</p>
          <p className="mt-7 max-w-[34em] text-xl sm:text-2xl sm:leading-snug">{project.summary[locale]}</p>
          {project.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-block bg-ink px-6 py-3.5 font-semibold text-paper hover:bg-cobalt hover:text-white"
            >
              {link.label[locale]}
            </a>
          ))}
        </div>

        {project.visuals && (
          <div className={`${wrap} pb-16 sm:pb-20`}>
            <div className="flex max-w-272 flex-col gap-16">
              {project.visuals.map((v, i) => <ProjectVisual key={i} visual={v} locale={locale} />)}
            </div>
          </div>
        )}

        <section className="bg-paper">
          <div className={`${wrap} grid gap-x-20 gap-y-12 py-20 lg:grid-cols-[2fr_3fr]`}>
            <dl className="flex flex-col gap-8">
              <div>
                <dt className="font-semibold">{t('role')}</dt>
                <dd className="mt-1">{project.role[locale]}</dd>
              </div>
              {project.stack.length > 0 && (
                <div>
                  <dt className="font-semibold">{t('stack')}</dt>
                  <dd className="mt-1">{project.stack.join(', ')}</dd>
                </div>
              )}
            </dl>
            <div>
              <h2 className="display text-[clamp(2rem,3.6vw,3rem)]">{t('contributions')}</h2>
              <ul className="mt-6">
                {project.contributions[locale].map((item) => (
                  <li key={item} className="border-t border-line py-4 text-xl">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {project.award && (
          <section className={`${wrap} py-16`}>
            <div className="max-w-160"><Award locale={locale} /></div>
          </section>
        )}

        <nav aria-label={t('next')} className="on-dark bg-night text-white">
          <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-6 py-16`}>
            <Link href={`/${locale}/projects/${next.slug}`} className="group">
              <span className="block text-mist">{t('next')}</span>
              <span className="display mt-1 block text-[clamp(2.25rem,4.4vw,3.75rem)] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-8">{projectName(next, locale)}</span>
            </Link>
            <Link href={`/${locale}#projects`} className="py-2.5 underline underline-offset-4">{t('all')}</Link>
          </div>
        </nav>
      </main>
    </>
  );
}
