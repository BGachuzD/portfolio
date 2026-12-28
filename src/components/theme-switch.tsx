'use client';

import {useLayoutEffect} from 'react';
import {useTranslations} from 'next-intl';

import {restoreTheme, setTheme, useTheme} from '@/lib/theme';

export default function ThemeSwitch() {
  const t = useTranslations('nav');
  const next = useTheme() === 'dark' ? 'light' : 'dark';
  const label = t(next === 'dark' ? 'toDark' : 'toLight');

  // Al cambiar de idioma, React crea un <html> nuevo sin el tema.
  useLayoutEffect(restoreTheme, []);

  return (
    <button type="button" onClick={() => setTheme(next)} aria-label={label} title={label} className="nav-link cursor-pointer self-center -mx-2.5 p-2.5">
      <svg aria-hidden viewBox="0 0 24 24" className={`size-5 transition-transform duration-300 ${next === 'light' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
