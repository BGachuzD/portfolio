import {getTranslations} from 'next-intl/server';

import {skills} from '@/content/experience';
import type {Locale} from '@/content/types';
import {getProjectsUsing} from '@/lib/content';
import SkillPicker from './skill-picker';

export default async function Skills({locale}: {locale: Locale}) {
  const t = await getTranslations({locale, namespace: 'skills'});

  return (
    <section id="skills" className="on-dark bg-night text-white">
      <div className="mx-auto max-w-324 px-5 py-20 sm:px-8 sm:py-26">
        <h2 className="display text-[clamp(2.1rem,4.6vw,4rem)]">{t('title')}</h2>
        <SkillPicker
          groups={skills.map(({name, items}) => ({
            name: name[locale],
            items: items.map((item) => ({name: item, projects: getProjectsUsing(item, locale)}))
          }))}
        />
      </div>
    </section>
  );
}
