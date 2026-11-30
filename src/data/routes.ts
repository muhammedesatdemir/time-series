import { LANGS, type Lang } from './siteCopy';
import { GAMES, type GameId } from './games';

export type PageId = 'hub' | `game:${GameId}` | `privacy:${GameId}`;

export function pagePath(lang: Lang, page: PageId): string {
  const pageSegment =
    page === 'hub'
      ? ''
      : page.startsWith('game:')
        ? GAMES[page.slice(5) as GameId].slug
        : `privacy/${GAMES[page.slice(8) as GameId].slug}`;
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return pageSegment ? `${prefix}/${pageSegment}/` : `${prefix}/`;
}

export function languageAlternates(page: PageId): ReadonlyArray<{ lang: Lang | 'x-default'; href: string }> {
  return [
    ...LANGS.map((lang) => ({ lang, href: pagePath(lang, page) })),
    { lang: 'x-default', href: pagePath('en', page) },
  ];
}
