import {projects} from '@/content/projects';
import type {Locale, Project} from '@/content/types';

export const projectName = (p: Project, locale: Locale) => p.title?.[locale] ?? p.name;

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/** Nombres de los proyectos que usan una tecnología. */
export function getProjectsUsing(skill: string, locale: Locale) {
  return projects
    .filter(({stack}) => stack.some((s) => s === skill))
    .map((p) => ({slug: p.slug, name: projectName(p, locale)}));
}
