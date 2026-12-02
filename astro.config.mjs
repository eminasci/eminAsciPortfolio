import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Yayın adresi: ortam değişkeni SITE_URL (Vercel / GitHub Actions'ta tanımlanır).
// Sitemap, canonical, Open Graph, robots.txt ve JSON-LD adresleri buradan üretilir.
// Tanımlı değilse yer tutucu kullanılır; gerçek alan adını SITE_URL ile ver.
const site = process.env.SITE_URL || 'https://example.com';

// Alt yol (ör. GitHub Pages proje sitesi: https://kullanici.github.io/repo/) için BASE_PATH=/repo ver.
// Kök dizinde (özel alan adı, kullanici.github.io, Vercel) yayınlarken boş bırak.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  devToolbar: { enabled: false },
  // Türkçe varsayılan dil ve kökte (/), İngilizce /en/ altında.
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-US' } },
      filter: (page) => !page.includes('/styleguide') && !page.includes('/404'),
    }),
  ],
});
