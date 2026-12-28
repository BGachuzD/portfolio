import type {Metadata, Viewport} from 'next';
import localFont from 'next/font/local';
import {notFound} from 'next/navigation';
import {NextIntlClientProvider} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';

import Footer from '@/components/footer';
import {site} from '@/content/site';
import {routing, type AppLocale} from '@/i18n/routing';
import {themeScript} from '@/lib/theme-script';
import '../globals.css';

const schibsted = localFont({
  src: '../../fonts/schibsted-grotesk-latin-wght-normal.woff2',
  weight: '400 900',
  variable: '--font-schibsted',
  display: 'swap'
});

type Props = {children: React.ReactNode; params: Promise<{locale: string}>};

export const viewport: Viewport = {
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#c8cdd3'},
    {media: '(prefers-color-scheme: dark)', color: '#17191b'}
  ]
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: Omit<Props, 'children'>): Promise<Metadata> {
  const {locale} = await params;
  const lang: AppLocale = locale === 'en' ? 'en' : 'es';
  const t = await getTranslations({locale: lang, namespace: 'meta'});

  return {
    metadataBase: new URL(site.url),
    title: {default: t('title'), template: `%s | ${site.name}`},
    description: t('description'),
    alternates: {canonical: `/${lang}`, languages: {es: '/es', en: '/en', 'x-default': '/es'}},
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: t('title'),
      description: t('description'),
      url: `/${lang}`,
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      images: [{url: '/images/og.png', width: 1200, height: 630, alt: site.name}]
    },
    twitter: {card: 'summary_large_image'}
  };
}

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({locale, namespace: 'nav'});

  return (
    <html lang={locale} className={schibsted.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
      </head>
      <body className="font-sans antialiased">
        <a href="#content" className="sr-only z-10 bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {t('skip')}
        </a>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
