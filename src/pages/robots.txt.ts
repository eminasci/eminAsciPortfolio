import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://example.com');
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /styleguide',
    '',
    `Sitemap: ${new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + '/sitemap-index.xml', origin).href}`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
