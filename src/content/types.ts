export type Locale = 'es' | 'en';

export type Localized<T> = Record<Locale, T>;

export type ProjectLink = {
  label: Localized<string>;
  href: string;
};

export type ProjectVisual =
  | {
      type: 'phone' | 'screen';
      src: string;
      /** Los contornos de la misma captura, sobre fondo transparente. */
      trace: string;
      width: number;
      height: number;
      alt: Localized<string>;
      caption: Localized<string>;
    }
  | {
      type: 'sites';
      width: number;
      height: number;
      /** Sin `href`, el sitio se muestra pero no se enlaza. */
      sites: {name: string; src: string; trace: string; href?: string; alt: Localized<string>}[];
      caption: Localized<string>;
    }
  | {type: 'modules'; caption: Localized<string>};

export type Project = {
  slug: string;
  name: string;
  /** Solo si el nombre cambia con el idioma. */
  title?: Localized<string>;
  award?: boolean;
  kind: Localized<string>;
  summary: Localized<string>;
  role: Localized<string>;
  contributions: Localized<string[]>;
  stack: string[];
  links?: ProjectLink[];
  visuals?: ProjectVisual[];
};
