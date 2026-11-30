import type { APIRoute } from 'astro';
import { SITE_ORIGIN, BASE_PATH, absoluteUrl } from '../config/site';
import { GAMES, GAME_IDS, googlePlayUrl } from '../data/games';
import { LANGS, LANGUAGE_NAMES } from '../data/siteCopy';
import { pagePath } from '../data/routes';

export const prerender = true;

const lines = [
  '# Demrivo Time Series',
  '',
  '> Three Android arcade games about time, reflexes and quick decisions. This is a static studio website; gameplay progress is stored locally in each app.',
  '',
  `- Website: ${absoluteUrl('/')}`,
  `- Full, multilingual facts and FAQs: ${absoluteUrl('/llms-full.txt')}`,
  `- Sitemap: ${absoluteUrl('/sitemap.xml')}`,
  `- Repository: https://github.com/muhammedesatdemir/time-series`,
  '',
  '## Games',
  ...GAME_IDS.flatMap((id) => {
    const game = GAMES[id];
    return [
      `- ${game.translations.en.title}: ${absoluteUrl(pagePath('en', `game:${id}`))}`,
      `  - Google Play: ${googlePlayUrl(game)}`,
      `  - Privacy: ${absoluteUrl(pagePath('en', `privacy:${id}`))}`,
    ];
  }),
  '',
  '## Languages',
  ...LANGS.map((lang) => `- ${LANGUAGE_NAMES[lang]} (${lang}): ${absoluteUrl(pagePath(lang, 'hub'))}`),
  '',
  `- Hosting configuration: ${SITE_ORIGIN}${BASE_PATH || '/'}`,
  '',
];

export const GET: APIRoute = () => new Response(lines.join('\n'), {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
