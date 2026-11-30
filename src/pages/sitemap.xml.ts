import type { APIRoute } from 'astro';
import { absoluteUrl } from '../config/site';
import { GAME_IDS } from '../data/games';
import { languageAlternates, type PageId } from '../data/routes';

export const prerender = true;

const pages: PageId[] = [
  'hub',
  ...GAME_IDS.map((id): PageId => `game:${id}`),
  ...GAME_IDS.map((id): PageId => `privacy:${id}`),
];

const xmlEscape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...pages.flatMap((page) =>
    languageAlternates(page)
      .filter((item) => item.lang !== 'x-default')
      .map((localePage) => {
        const alternates = languageAlternates(page)
          .map((item) => `    <xhtml:link rel="alternate" hreflang="${item.lang}" href="${xmlEscape(absoluteUrl(item.href))}" />`)
          .join('\n');
        return `  <url>\n    <loc>${xmlEscape(absoluteUrl(localePage.href))}</loc>\n${alternates}\n  </url>`;
      }),
  ),
  '</urlset>',
  '',
].join('\n');

export const GET: APIRoute = () => new Response(xml, {
  headers: { 'Content-Type': 'application/xml; charset=utf-8' },
});
