import type { APIRoute } from 'astro';
import { absoluteUrl } from '../config/site';
import { GAMES, GAME_IDS, googlePlayUrl } from '../data/games';
import { LANGS, LANGUAGE_NAMES } from '../data/siteCopy';
import { pagePath } from '../data/routes';

export const prerender = true;

const lines = [
  '# Demrivo Time Series — verified game information',
  '',
  'The following descriptions are based on the games’ current code and in-repository product rules. They describe fictional arcade gameplay, not real financial services.',
  '',
  ...LANGS.flatMap((lang) => [
    `## ${LANGUAGE_NAMES[lang]} (${lang})`,
    '',
    `Studio hub: ${absoluteUrl(pagePath(lang, 'hub'))}`,
    '',
    ...GAME_IDS.flatMap((id) => {
      const game = GAMES[id];
      const text = game.translations[lang];
      return [
        `### ${text.title}`,
        '',
        `- Android package: ${game.packageId}`,
        `- Game page: ${absoluteUrl(pagePath(lang, `game:${id}`))}`,
        `- Privacy policy: ${absoluteUrl(pagePath(lang, `privacy:${id}`))}`,
        `- Google Play: ${googlePlayUrl(game)}`,
        `- Genre: ${game.genre}`,
        `- Description: ${text.description}`,
        `- Core mechanic: ${text.mechanic}`,
        `- Modes: ${text.modes.join(' ')}`,
        `- Run length: ${text.session}`,
        `- Offline behavior: ${text.offline}`,
        `- Intended audience: ${text.audience}`,
        ...(text.disclaimer ? [`- Financial disclaimer: ${text.disclaimer}`] : []),
        '- Verified features:',
        ...text.features.map((feature) => `  - ${feature}`),
        '- Frequently asked questions:',
        ...text.faqs.flatMap((faq) => [`  - Q: ${faq.question}`, `    A: ${faq.answer}`]),
        '',
      ];
    }),
  ]),
].join('\n');

export const GET: APIRoute = () => new Response(lines, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
