// Geliştirme için soyut placeholder görselleri üretir (sharp, Astro ile gelir).
// Kullanım: node scripts/make-placeholders.mjs
// Gerçek görselleri public/images/projects/<slug>/ altına aynı adlarla koyunca bunlar ezilir.
import sharp from 'sharp';
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const projects = JSON.parse(await readFile(join(root, 'src/data/projects.json'), 'utf8'));

const W = 1600;
const H = 1000;
const palettes = [
  ['#171512', '#201b16', '#2a241d', '#0e0d0b'],
  ['#1a1613', '#241d17', '#322920', '#0e0d0b'],
  ['#15130f', '#1f1b15', '#2c261e', '#0e0d0b'],
];

/** Basit deterministik rastgele */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function svgFor(seed, variant) {
  const r = rng(seed);
  const [bg, c1, c2, c3] = palettes[variant % palettes.length];
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>`;

  // Uzak sırt
  let x = 0;
  let d = `M0 ${H * 0.62}`;
  while (x < W) {
    x += 120 + r() * 160;
    d += ` L${Math.min(x, W)} ${H * (0.42 + r() * 0.26)}`;
  }
  out += `<path d="${d} V${H} H0Z" fill="${c1}"/>`;

  // Basamaklı bloklar
  x = 0;
  let y = H * 0.7;
  d = `M0 ${y}`;
  while (x < W) {
    const w = 90 + r() * 170;
    x = Math.min(x + w, W);
    d += ` H${x}`;
    y = H * (0.6 + r() * 0.2);
    d += ` V${y}`;
  }
  out += `<path d="${d} V${H} H0Z" fill="${c2}"/>`;

  // Havada platformlar
  for (let i = 0; i < 4; i++) {
    const px = r() * (W - 400);
    const py = H * (0.3 + r() * 0.3);
    const pw = 160 + r() * 260;
    out += `<rect x="${px}" y="${py}" width="${pw}" height="16" fill="${c2}"/><rect x="${px}" y="${py}" width="${pw}" height="2" fill="#4a4036"/>`;
  }

  // Zemin
  out += `<path d="M0 ${H * 0.9} H${W * 0.2} V${H * 0.86} H${W * 0.5} V${H * 0.92} H${W * 0.8} V${H * 0.88} H${W} V${H} H0Z" fill="${c3}"/>`;
  return out + '</svg>';
}

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function make(file, seed, variant) {
  if (await exists(file)) return;
  await mkdir(dirname(file), { recursive: true });
  await sharp(Buffer.from(svgFor(seed, variant))).webp({ quality: 72 }).toFile(file);
  console.log('yazıldı', file.replace(root, '.'));
}

let n = 0;
for (const p of projects) {
  n += 1;
  const items = [p.cover, ...(p.screenshots ?? [])].filter((s) => typeof s === 'string' && s.trim());
  let k = 0;
  for (const rel of items) {
    if (!rel.startsWith('/images/')) continue;
    // Görseller src/assets altında durur (astro:assets ile optimize edilir).
    await make(join(root, 'src/assets', rel), n * 977 + k * 131, n + k);
    k += 1;
  }
}

// Varsayılan Open Graph görseli (1200x630). Kendi görselinle değiştirmek için public/og-default.jpg'yi ez.
const ogFile = join(root, 'public/og-default.jpg');
if (!(await exists(ogFile))) {
  await mkdir(dirname(ogFile), { recursive: true });
  await sharp(Buffer.from(svgFor(4242, 1)))
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 82 })
    .toFile(ogFile);
  console.log('yazıldı ./public/og-default.jpg');
}
