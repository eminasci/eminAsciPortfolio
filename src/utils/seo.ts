import type { Project } from '../types/project';
import type { Locale } from '../types/i18n';
import { cleanList } from '../types/project';
import { tx } from '../i18n/utils';
import { safeHref } from './media';

interface ProjectLdOptions {
  url: string;
  locale: Locale;
  image?: string | undefined;
  authorName: string;
  authorUrl?: string | undefined;
}

/** Oyun → VideoGame, yazılım → SoftwareApplication (ikisi de CreativeWork alt türüdür). */
export function projectJsonLd(p: Project, o: ProjectLdOptions): Record<string, unknown> {
  const sameAs = [p.github, p.itch, p.steam, p.demo]
    .map((l) => safeHref(l))
    .filter((l): l is string => Boolean(l));
  const keywords = cleanList(p.stack);

  return {
    '@context': 'https://schema.org',
    '@type': p.type === 'game' ? 'VideoGame' : 'SoftwareApplication',
    name: tx(p.title, o.locale),
    description: tx(p.description, o.locale),
    abstract: tx(p.summary, o.locale),
    url: o.url,
    dateCreated: String(p.year),
    inLanguage: o.locale,
    author: {
      '@type': 'Person',
      name: o.authorName,
      ...(o.authorUrl ? { url: o.authorUrl } : {}),
    },
    ...(o.image ? { image: o.image } : {}),
    ...(keywords.length ? { keywords: keywords.join(', ') } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(p.type === 'software' ? { applicationCategory: 'DeveloperApplication' } : {}),
  };
}
