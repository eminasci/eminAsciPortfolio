import type { Localized, Text } from './i18n';

export interface StackCategory {
  label: Text;
  items: string[];
}

export interface Socials {
  github?: string | null;
  linkedin?: string | null;
  itch?: string | null;
}

/** src/data/site.json şeması. Boş/null alanlar için UI render edilmez. Metinler { tr, en } olabilir. */
export interface Site {
  name: string;
  tagline?: Text | null;
  /** Hakkımda bölümü başlığı; boşsa arayüz sözlüğündeki varsayılan kullanılır. */
  aboutTitle?: Text | null;
  education?: Text | null;
  /** CV (PDF) yolu, site köküne göre (public/ altında). Boşsa footer'da CV bağlantısı çıkmaz. */
  cv?: string | null;
  email?: string | null;
  location?: Text | null;
  status?: Text | null;
  experienceYears?: number | null;
  mainTools?: string[] | null;
  currentlyWorkingOn?: Text | null;
  about: string[] | Localized<string[]>;
  stack: StackCategory[];
  socials?: Socials | null;
}
