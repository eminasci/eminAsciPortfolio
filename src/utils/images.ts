import type { ImageMetadata } from 'astro';
import { safeHref } from './media';

/**
 * Yerel görseller src/assets/images/** altında durur ve astro:assets ile optimize edilir.
 * JSON'daki "/images/projects/x/cover.webp" yolu → src/assets/images/projects/x/cover.webp
 * Dosya yoksa ya da alan boşsa `resolveImage` undefined döner ve hiçbir görsel UI render edilmez.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/**/*.{webp,jpg,jpeg,png,avif}', {
  eager: true,
});

export type ResolvedImage =
  | { kind: 'local'; meta: ImageMetadata }
  | { kind: 'remote'; src: string };

export function resolveImage(value: string | null | undefined): ResolvedImage | undefined {
  const url = safeHref(value);
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return { kind: 'remote', src: url };
  const found = modules[`/src/assets${url}`];
  return found ? { kind: 'local', meta: found.default } : undefined;
}
