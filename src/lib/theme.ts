'use client';

import {useSyncExternalStore} from 'react';

export type Theme = 'light' | 'dark';

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {attributeFilter: ['data-theme']});
  return () => observer.disconnect();
}

export const useTheme = () => useSyncExternalStore<Theme>(subscribe, read, () => 'light');

/** Vuelve a poner el tema si falta. `applyTheme` se define en theme-script.ts. */
export function restoreTheme() {
  if (!document.documentElement.dataset.theme) (window as {applyTheme?: () => void}).applyTheme?.();
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Sin almacenamiento, el cambio dura lo que dure la visita.
  }
}
