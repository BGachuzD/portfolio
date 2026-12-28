import {setRequestLocale} from 'next-intl/server';

import Experience from '@/components/experience';
import Header from '@/components/header';
import Hero from '@/components/hero';
import Projects from '@/components/projects';
import Skills from '@/components/skills';
import type {Locale} from '@/content/types';

export default async function HomePage({params}: {params: Promise<{locale: Locale}>}) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <main id="content">
      <Hero>
        <Header locale={locale} overlay />
      </Hero>
      <Projects locale={locale} />
      <Skills locale={locale} />
      <Experience locale={locale} />
    </main>
  );
}
