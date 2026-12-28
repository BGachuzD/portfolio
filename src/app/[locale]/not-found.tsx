import Link from 'next/link';
import {getLocale, getTranslations} from 'next-intl/server';
import type {Locale} from '@/content/types';
import Header from '@/components/header';

export default async function NotFound() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({locale, namespace: 'notFound'});

  return (
    <>
      <Header locale={locale} />
      <main id="content" className="mx-auto max-w-324 px-5 pt-20 pb-40 sm:px-8">
        <h1 className="display text-[clamp(2.5rem,6vw,5rem)]">{t('title')}</h1>
        <p className="mt-5 text-xl">{t('body')}</p>
        <Link href={`/${locale}`} className="mt-8 inline-block bg-ink px-6 py-3.5 font-semibold text-paper hover:bg-cobalt hover:text-white">{t('home')}</Link>
      </main>
    </>
  );
}
