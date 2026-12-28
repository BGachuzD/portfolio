import type {MetadataRoute} from 'next';
import {projects} from '@/content/projects';
import {site} from '@/content/site';
import {routing} from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      alternates: {languages: {es: `${site.url}/es${path}`, en: `${site.url}/en${path}`}}
    }))
  );
}
