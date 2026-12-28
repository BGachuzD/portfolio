import Image from 'next/image';
import {getTranslations} from 'next-intl/server';

import type {Locale, ProjectVisual as Visual} from '@/content/types';
import {OneApp, SplitApp} from './modules-sketch';
import Scrub from './scrub';
import SiteGallery from './site-gallery';

const SIZES = '(max-width: 1024px) 100vw, 740px';

export default async function ProjectVisual({visual, locale}: {visual: Visual; locale: Locale}) {
  const t = await getTranslations({locale, namespace: 'projects'});

  if (visual.type === 'sites') {
    return (
      <SiteGallery
        width={visual.width}
        height={visual.height}
        caption={visual.caption[locale]}
        sites={visual.sites.map((s) => ({...s, alt: s.alt[locale]}))}
      />
    );
  }

  const phone = visual.type === 'phone';
  const image = (src: string, alt: string) =>
    visual.type !== 'modules' && (
      <Image
        src={src}
        width={visual.width}
        height={visual.height}
        alt={alt}
        sizes={phone ? '360px' : SIZES}
        className={phone ? 'mx-auto h-auto w-full max-w-90' : 'h-auto w-full'}
      />
    );

  return (
    <figure>
      {visual.type === 'modules' ? (
        <Scrub label={t('split')} trace={<OneApp />} product={<SplitApp />} />
      ) : (
        <Scrub
          label={t('compare')}
          rest={phone ? 46 : 28}
          className={phone ? 'phone-guides' : ''}
          trace={image(visual.trace, '')}
          product={image(visual.src, visual.alt[locale])}
        />
      )}
      <figcaption className="mt-4 text-base text-soft">{visual.caption[locale]}</figcaption>
    </figure>
  );
}
