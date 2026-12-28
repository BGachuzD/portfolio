import Link from 'next/link';
import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/content/types';
import {site} from '@/content/site';
import LocaleSwitch from './locale-switch';
import Logo from './logo';
import ThemeSwitch from './theme-switch';

export default async function Header({locale, overlay = false}: {locale: Locale; overlay?: boolean}) {
  const t = await getTranslations({locale, namespace: 'nav'});
  const link = 'nav-link py-2.5';

  return (
    <header
      className={`${overlay ? 'header-overlay' : ''} flex flex-wrap items-center gap-x-7 px-5 py-4 sm:px-8 sm:py-5`}
    >
      <Link href={`/${locale}`} className={`${link} mr-auto flex items-center gap-3 font-semibold`}>
        <Logo className="size-9" />
        {site.name}
      </Link>
      <nav aria-label={t('main')} className="flex flex-wrap gap-x-4 text-base max-sm:order-1 max-sm:w-full sm:gap-x-6 sm:text-lg">
        <Link href={`/${locale}#projects`} className={link}>{t('projects')}</Link>
        <Link href={`/${locale}#skills`} className={link}>{t('skills')}</Link>
        <Link href={`/${locale}#experience`} className={link}>{t('experience')}</Link>
        <a href={site.cv} target="_blank" rel="noopener" className={link}>{t('cv')}</a>
        <LocaleSwitch />
      </nav>
      <ThemeSwitch />
    </header>
  );
}
