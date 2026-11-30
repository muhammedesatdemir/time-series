import { absoluteUrl, withBase } from '../config/site';
import { pagePath, type PageId } from '../data/routes';
import type { Lang } from '../data/siteCopy';

export function localizedPath(lang: Lang, page: PageId): string {
  return withBase(pagePath(lang, page));
}

export function localizedUrl(lang: Lang, page: PageId): string {
  return absoluteUrl(pagePath(lang, page));
}

export function localeTag(lang: Lang): string {
  return { en: 'en_US', tr: 'tr_TR', de: 'de_DE', es: 'es_ES', pt: 'pt_BR' }[lang];
}
