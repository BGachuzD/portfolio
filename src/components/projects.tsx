import Link from 'next/link';
import {getTranslations} from 'next-intl/server';

import {projects} from '@/content/projects';
import type {Locale, Project} from '@/content/types';
import {projectName} from '@/lib/content';
import Award from './award';
import ProjectVisual from './project-visual';

export default async function Projects({locale}: {locale: Locale}) {
  const t = await getTranslations({locale, namespace: 'projects'});
  const shown = projects.filter((p) => p.visuals);
  const listed = projects.filter((p) => !p.visuals);

  const more = (p: Project) => (
    <Link
      href={`/${locale}/projects/${p.slug}`}
      aria-label={`${t('view')}: ${projectName(p, locale)}`}
      className="inline-block py-2.5 font-semibold underline underline-offset-4 hover:text-accent"
    >
      {t('view')}
    </Link>
  );
  const work = (p: Project) => (
    <ul>
      {p.contributions[locale].map((item) => (
        <li key={item} className="border-t border-rule py-2.5">{item}</li>
      ))}
    </ul>
  );

  return (
    <section id="projects" className="mx-auto max-w-324 px-5 pt-20 pb-20 sm:px-8 sm:pt-26 sm:pb-26">
      <div className="mb-14 grid items-end gap-x-20 gap-y-5 sm:mb-18 lg:grid-cols-[2fr_1fr]">
        <h2 className="display text-[clamp(2.1rem,4.6vw,4rem)]">{t('title')}</h2>
        <p>{t('intro')}</p>
      </div>

      {shown.map((p) => (
        <article key={p.slug} className="grid items-start gap-x-18 gap-y-11 border-t border-ink py-14 sm:py-18 lg:grid-cols-[5fr_7fr]">
          <div className="lg:sticky lg:top-10">
            <h3 className="display text-[clamp(2.1rem,4vw,3.4rem)]">{projectName(p, locale)}</h3>
            <p className="mt-2 font-semibold text-accent">{p.kind[locale]}</p>
            <p className="mt-5 mb-6 max-w-[32em] text-xl">{p.summary[locale]}</p>
            {work(p)}
            {p.stack.length > 0 && <p className="mt-4 font-semibold">{p.stack.join(', ')}</p>}
            <div className="mt-2">{more(p)}</div>
            {p.award && <div className="mt-6"><Award locale={locale} /></div>}
          </div>
          <div className="flex flex-col gap-14">
            {p.visuals?.map((v, i) => <ProjectVisual key={i} visual={v} locale={locale} />)}
          </div>
        </article>
      ))}

      {listed.map((p) => (
        <article key={p.slug} className="grid items-start gap-x-18 gap-y-6 border-t border-ink py-11 lg:grid-cols-[5fr_7fr]">
          <div>
            <h3 className="display text-[clamp(1.9rem,3.2vw,2.75rem)]">{projectName(p, locale)}</h3>
            <p className="mt-2 font-semibold text-accent">{p.kind[locale]}</p>
          </div>
          <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            <div>
              <p className="text-xl">{p.summary[locale]}</p>
              {p.stack.length > 0 && <p className="mt-4 font-semibold">{p.stack.join(', ')}</p>}
              <div className="mt-1.5">{more(p)}</div>
            </div>
            {work(p)}
          </div>
        </article>
      ))}
    </section>
  );
}
