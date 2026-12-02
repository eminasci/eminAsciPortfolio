import data from '../data/projects.json';
import type { Project } from '../types/project';

/** Tek kaynak: src/data/projects.json */
export const projects = data as Project[];

/** 0 → "01", 11 → "12" */
export function pad(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function indexOfProject(slug: string): number {
  return projects.findIndex((p) => p.slug === slug);
}

/** Listenin sonunda başa döner. Tek proje varsa null. */
export function nextProject(slug: string): { project: Project; index: number } | null {
  if (projects.length < 2) return null;
  const i = indexOfProject(slug);
  if (i === -1) return null;
  const nextIndex = (i + 1) % projects.length;
  const project = projects[nextIndex];
  return project ? { project, index: nextIndex } : null;
}
