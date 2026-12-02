import data from '../data/site.json';
import type { Site } from '../types/site';
import { cleanString } from '../types/project';
import { safeHref } from './media';

export const site = data as Site;

export const email = cleanString(site.email);

/** Yalnızca dolu ve güvenli olan sosyal linkler. */
export interface SocialLink {
  key: string;
  label: string;
  href: string;
}

const candidates: { key: string; label: string; href: string | undefined }[] = [
  { key: 'github', label: 'GitHub', href: safeHref(site.socials?.github) },
  { key: 'linkedin', label: 'LinkedIn', href: safeHref(site.socials?.linkedin) },
  { key: 'itch', label: 'itch.io', href: safeHref(site.socials?.itch) },
];

export const socials: SocialLink[] = candidates.flatMap((c) =>
  c.href ? [{ key: c.key, label: c.label, href: c.href }] : [],
);

export const hasContact = Boolean(email) || socials.length > 0;
