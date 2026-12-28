import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/content/types';
import {site} from '@/content/site';

export default async function Award({locale}: {locale: Locale}) {
  const t = await getTranslations({locale, namespace: 'award'});
  const link = 'inline-block py-1.5 underline underline-offset-4';

  return (
    <div className="on-dark bg-cobalt px-6.5 py-5.5 text-white">
      <p className="text-[1.35rem] leading-tight font-semibold">{t('title')}</p>
      <p className="mt-2 mb-2">{t('body')}</p>
      <ul>
        <li><a href={site.award} target="_blank" rel="noopener" className={link}>{t('news')}</a></li>
        <li><a href={site.team} target="_blank" rel="noopener" className={link}>{t('team')}</a></li>
      </ul>
    </div>
  );
}
