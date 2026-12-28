import {getTranslations} from 'next-intl/server';

import {jobs, milestones} from '@/content/experience';
import type {Locale} from '@/content/types';
import {getProjectBySlug, projectName} from '@/lib/content';
import Portrait from './portrait';
import Timeline from './timeline';

const [startYear, startMonth] = jobs[0].from.split('-').map(Number);
/** Meses desde el primer trabajo. */
const month = (date: string) => {
  const [y, m] = date.split('-').map(Number);
  return (y - startYear) * 12 + m - startMonth;
};

export default async function Experience({locale}: {locale: Locale}) {
  const t = await getTranslations({locale, namespace: 'experience'});
  // La página es estática: "hoy" es la fecha de la última publicación.
  const today = month(new Date().toISOString().slice(0, 7));
  const format = new Intl.DateTimeFormat(locale, {month: 'long', year: 'numeric', timeZone: 'UTC'});
  const months = Array.from({length: today + 1}, (_, i) => {
    const text = format.format(new Date(Date.UTC(startYear, startMonth - 1 + i, 15)));
    return text[0].toUpperCase() + text.slice(1);
  });

  return (
    <section id="experience" className="bg-paper">
      <div className="mx-auto max-w-324 px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-end gap-x-20 gap-y-5 lg:grid-cols-[2fr_1fr]">
          <h2 className="display text-[clamp(2.1rem,4.6vw,4rem)]">{t('title')}</h2>
          <p>{t('intro')}</p>
        </div>
        <Timeline
          months={months}
          firstMonth={startMonth - 1}
          firstYear={startYear}
          jobs={jobs.map((j) => ({
            company: j.company,
            label: j.label,
            role: j.role[locale],
            body: j.body[locale],
            from: month(j.from),
            to: Math.min(today, j.to ? month(j.to) : today),
            projects: j.projects.flatMap((slug) => {
              const p = getProjectBySlug(slug);
              return p ? [{slug, name: projectName(p, locale)}] : [];
            })
          }))}
          milestones={milestones.map((m) => ({at: month(m.at), text: m.text[locale]}))}
        >
          <Portrait alt={t('portrait')} />
          <p className="mt-5.5">{t('about')}</p>
        </Timeline>
      </div>
    </section>
  );
}
