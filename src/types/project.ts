import type { Text } from './i18n';

export type ProjectType = 'game' | 'software';

export interface ProjectHighlight {
  title: Text;
  text?: Text | null;
}

/**
 * projects.json şeması.
 * Opsiyonel alanlar null, boş string veya (screenshots için) boş dizi olabilir.
 * Boş olan alana ait hiçbir UI render edilmez — bunun için `hasValue` kullan.
 */
export interface Project {
  slug: string;
  type: ProjectType;
  /** title, role, summary, description: düz string ya da { tr, en } */
  title: Text;
  year: number;
  role: Text;
  summary: Text;
  description: Text;
  stack: string[];

  /* ---- Opsiyonel: madde listesi (oyun listesi, öne çıkanlar vb.) ---- */
  highlightsTitle?: Text | null;
  highlights?: ProjectHighlight[] | null;

  /* ---- Opsiyonel medya ve linkler ---- */
  cover?: string | null;
  video?: string | null;
  /** Video oynatıcının ön görseli. Boşsa düz yüzey üzerinde oynat düğmesi gösterilir. */
  poster?: string | null;
  github?: string | null;
  itch?: string | null;
  steam?: string | null;
  demo?: string | null;
  screenshots?: string[] | null;

  featured: boolean;
}

/** Alan gerçekten dolu mu? (null / undefined / "" / boşluk / boş dizi → false) */
export function hasValue(value: string | readonly string[] | null | undefined): boolean {
  if (value == null) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  return value.some((item) => item.trim().length > 0);
}

/** Dolu bir dizi döndürür; boş/null ise [] — UI tarafında `.length` kontrolü yeterli olur. */
export function cleanList(value: readonly string[] | null | undefined): string[] {
  return (value ?? []).filter((item) => item.trim().length > 0);
}

/** Dolu bir string döndürür; boşsa undefined. */
export function cleanString(value: string | null | undefined): string | undefined {
  return value && value.trim().length > 0 ? value.trim() : undefined;
}
