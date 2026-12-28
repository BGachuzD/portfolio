import {getTranslations} from 'next-intl/server';
import {site} from '@/content/site';
import Logo from './logo';

export default async function Footer({locale}: {locale: string}) {
  const t = await getTranslations({locale, namespace: 'contact'});
  const link = 'inline-block py-2.5 underline underline-offset-4';

  return (
    <footer id="contact" className="on-dark bg-cobalt text-white">
      <div className="mx-auto max-w-324 px-5 py-20 sm:px-8 sm:py-24">
        <Logo className="size-16" />
        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-12 gap-y-5">
          <p className="display text-[clamp(2.1rem,5vw,4.4rem)]">{t('title')}</p>
          <ul className="flex flex-wrap gap-x-7">
            {site.email && <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>}
            <li><a href={site.linkedin} target="_blank" rel="noopener" className={link}>LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noopener" className={link}>GitHub</a></li>
            <li><a href={site.cv} target="_blank" rel="noopener" className={link}>{t('cv')}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
