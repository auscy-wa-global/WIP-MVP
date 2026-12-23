import { SITES } from './sites.mjs';

// Map-ID helpers: turn "AC-04" into a link, on this site or across the network.
export function idToHref(id, all, currentSite) {
  const p = all.find((e) => e.data.id === id);
  if (!p) return null;
  if (p.data.site === currentSite) return p.data.url;
  return `https://${SITES[p.data.site].domain}${p.data.url === '/' ? '/' : p.data.url}`;
}

export function slugOf(url) {
  return url === '/' ? undefined : url.replace(/^\//, '');
}
