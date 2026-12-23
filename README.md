# AusCy network sites (work in progress)

One Astro project that builds several static sites from one set of Markdown pages.

| Key | Domain | Page IDs |
|---|---|---|
| auscy | auscy.com.au | AC-xx |
| cyberhelp | cyberhelp.now | CH-xx |
| aussiecyberhelp | aussiecyberhelp.com.au | SB-xx |
| aussieaiguys | aussieaiguys.com.au | AI-xx |
| aussieitguy | aussieitguy.com.au | IG-xx |

## How it works
- One Markdown file per page: `src/content/pages/<site>/<slug>.md`. Frontmatter holds the page's ID, URL, role, primary and secondary keywords, intent, parent page, title, meta, H1, call to action and status. The schema in `src/content.config.ts` fails the build if a page is malformed.
- Page content is not in this repository yet. One example page shows the format.
- `npm run check:map` flags keyword clashes, missing parents, weak titles and meta length.
- `status` is one of Not started, Drafted, Final, Live. Only Live pages go in the sitemap and drop the noindex tag. robots.txt blocks crawlers until a build runs with `LAUNCH=yes`.
- Business details (ABN, email, phone, booking) live in `src/sites.mjs` and show as placeholders until filled.

## Commands
```
npm install
npm run check:map
SITE_KEY=auscy npx astro dev      # one site locally
npm run build:all                 # every site into dist/<key>/
npm run preview:bundle            # one clickable preview of all sites in preview/
```
