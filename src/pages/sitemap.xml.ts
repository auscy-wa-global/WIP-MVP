import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const key = process.env.SITE_KEY || 'auscy';
  const pages = (await getCollection('pages')).filter((e) => e.data.site === key && e.data.status === 'Live');
  const urls = pages.map((p) => `  <url><loc>${new URL(p.data.url, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
