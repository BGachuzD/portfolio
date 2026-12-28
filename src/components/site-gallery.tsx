'use client';

import {useState} from 'react';
import Image from 'next/image';
import {useTranslations} from 'next-intl';

import Scrub from './scrub';

type Site = {name: string; src: string; trace: string; href?: string; alt: string};

export default function SiteGallery({sites, width, height, caption}: {sites: Site[]; width: number; height: number; caption: string}) {
  const t = useTranslations('projects');
  const [open, setOpen] = useState(0);
  const site = sites[open];
  const image = (src: string, alt: string) => (
    <Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 1024px) 100vw, 740px" className="h-auto w-full" />
  );

  return (
    <figure>
      <div role="group" aria-label={t('sites')} className="mb-7 flex flex-wrap gap-x-7">
        {sites.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === open}
            onClick={() => setOpen(i)}
            className={`cursor-pointer border-b-2 py-2 text-xl font-medium hover:border-ink ${i === open ? 'border-ink' : 'border-transparent text-soft'}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <Scrub key={site.name} label={t('compare')} trace={image(site.trace, '')} product={image(site.src, site.alt)} />
      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 text-base text-soft">
        {caption}
        {site.href && (
          <a href={site.href} target="_blank" rel="noopener" className="py-1.5 font-semibold text-ink underline underline-offset-4 hover:text-accent">
            {t('visit', {name: site.name})}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
