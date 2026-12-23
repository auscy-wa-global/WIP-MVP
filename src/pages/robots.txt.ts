import type { APIRoute } from 'astro';
// Blocks all crawlers until LAUNCH=yes is set for the build.
export const GET: APIRoute = ({ site }) => {
  const live = process.env.LAUNCH === 'yes';
  const body = live ? `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site).href}\n` : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
