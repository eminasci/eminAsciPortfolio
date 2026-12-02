import { cleanString } from '../types/project';

/** Yalnızca http(s) veya site içi (/...) adresleri kabul eder; javascript: vb. reddedilir. */
export function safeHref(value: string | null | undefined): string | undefined {
  const url = cleanString(value);
  if (!url) return undefined;
  return /^(https?:\/\/|\/(?!\/))/i.test(url) ? url : undefined;
}

export type VideoSource =
  | { kind: 'youtube'; id: string }
  | { kind: 'file'; src: string };

const YOUTUBE_PATTERNS = [
  /^https?:\/\/(?:www\.|m\.)?youtube\.com\/watch\?(?:.*&)?v=([\w-]{11})/i,
  /^https?:\/\/(?:www\.)?youtube\.com\/(?:embed|shorts|live)\/([\w-]{11})/i,
  /^https?:\/\/youtu\.be\/([\w-]{11})/i,
];

/** YouTube adresi veya doğrudan .mp4/.webm dosyası. Tanınmayan/boş değer → null. */
export function parseVideo(value: string | null | undefined): VideoSource | null {
  const url = safeHref(value);
  if (!url) return null;

  for (const pattern of YOUTUBE_PATTERNS) {
    const match = pattern.exec(url);
    if (match?.[1]) return { kind: 'youtube', id: match[1] };
  }

  if (/\.(mp4|webm)(\?.*)?$/i.test(url)) return { kind: 'file', src: url };
  return null;
}
