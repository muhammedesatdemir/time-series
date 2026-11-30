import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const searchConsoleFile = 'google767d5e8d44006013.html';
const languages = ['en', 'tr', 'de', 'es', 'pt'];
/** @type {Array<'time-market' | 'time-thief' | 'slow-dodge'>} */
const games = ['time-market', 'time-thief', 'slow-dodge'];
/** @type {Record<(typeof games)[number], number>} */
const screenshotCounts = {
  'time-market': 4,
  'time-thief': 5,
  'slow-dodge': 4,
};
/** @type {Record<(typeof games)[number], Record<(typeof languages)[number], string>>} */
const screenshotLocales = {
  'time-market': { en: 'en', tr: 'tr', de: 'de', es: 'es', pt: 'pt' },
  'time-thief': { en: 'en', tr: 'tr', de: 'en', es: 'es', pt: 'pt' },
  'slow-dodge': { en: 'en', tr: 'tr', de: 'de', es: 'es', pt: 'pt' },
};
/** @type {Record<(typeof games)[number], string>} */
const packageIds = {
  'time-market': 'com.demrivo.timemarket',
  'time-thief': 'com.demrivo.timethief',
  'slow-dodge': 'com.demrivo.slowdodge',
};
const repository = process.env.GITHUB_REPOSITORY ?? 'muhammedesatdemir/time-series';
const [owner, repositoryName] = repository.split('/');
const origin = new URL(process.env.SITE_ORIGIN ?? `https://${owner}.github.io`).origin;
const basePath = (process.env.BASE_PATH ?? (repositoryName.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '' : `/${repositoryName}`))
  .replace(/^\/+|\/+$/g, '');
const publicBase = basePath ? `/${basePath}` : '';
const pagePaths = [
  '/',
  ...languages.slice(1).map((lang) => `/${lang}/`),
  ...games.map((game) => `/${game}/`),
  ...languages.slice(1).flatMap((lang) => games.map((game) => `/${lang}/${game}/`)),
  ...games.map((game) => `/privacy/${game}/`),
  ...languages.slice(1).flatMap((lang) => games.map((game) => `/${lang}/privacy/${game}/`)),
];

for (const route of pagePaths) {
  const file = path.join(dist, route.replace(/^\/+|\/+$/g, ''), 'index.html');
  await stat(file);
  const html = await readFile(file, 'utf8');
  assert.ok(html.includes(`rel="canonical" href="${origin}${publicBase}${route}"`), `${route} has a self-canonical`);
  assert.match(html, /hreflang="x-default"/, `${route} has the x-default alternate`);
  assert.equal((html.match(/rel="alternate" hreflang=/g) ?? []).length, 6, `${route} has all language alternates`);
  assert.match(html, /property="og:title"/, `${route} has Open Graph metadata`);
  assert.match(html, /property="og:image"/, `${route} has a social image`);

  for (const match of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    const imageUrl = new URL(match[1], `${origin}/`);
    if (imageUrl.origin !== origin || !imageUrl.pathname.startsWith(`${publicBase}/`)) continue;
    const relative = decodeURIComponent(imageUrl.pathname.slice(publicBase.length)).replace(/^\/+/, '');
    await stat(path.join(dist, relative));
  }
}

for (const game of games) {
  for (const lang of languages) {
    const route = lang === 'en' ? `/${game}/` : `/${lang}/${game}/`;
    const html = await readFile(path.join(dist, route.replace(/^\/+|\/+$/g, ''), 'index.html'), 'utf8');
    const schemaScript = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(schemaScript, `${route} has a JSON-LD graph`);
    /** @type {{ '@graph': Array<{ '@type': string; mainEntity?: unknown[]; image?: string[]; screenshot?: string[] }> }} */
    const schema = JSON.parse(schemaScript[1]);
    const videoGame = schema['@graph'].find((item) => item['@type'] === 'VideoGame');
    const softwareApplication = schema['@graph'].find((item) => item['@type'] === 'SoftwareApplication');
    assert.ok(videoGame, `${route} has VideoGame JSON-LD`);
    assert.ok(softwareApplication, `${route} has SoftwareApplication JSON-LD`);
    const featureUrl = `${origin}${publicBase}/images/games/${game}/feature.webp`;
    const screenshotLocale = screenshotLocales[game][lang];
    const screenshotUrls = Array.from(
      { length: screenshotCounts[game] },
      (_, index) => `${origin}${publicBase}/screenshots/${game}/${screenshotLocale}/${String(index + 1).padStart(2, '0')}.webp`,
    );
    for (const entity of [videoGame, softwareApplication]) {
      assert.deepEqual(entity.image, [featureUrl], `${route} schema references its feature graphic`);
      assert.deepEqual(entity.screenshot, screenshotUrls, `${route} schema references every screenshot`);
      for (const imageUrl of [...entity.image, ...entity.screenshot]) {
        const parsedUrl = new URL(imageUrl);
        assert.equal(parsedUrl.origin, origin, `${route} schema image uses the site origin`);
        assert.ok(parsedUrl.pathname.startsWith(`${publicBase}/`), `${route} schema image respects the base path`);
        const relative = decodeURIComponent(parsedUrl.pathname.slice(publicBase.length)).replace(/^\/+/, '');
        await stat(path.join(dist, relative));
      }
    }
    for (const screenshotUrl of screenshotUrls) {
      const pathWithBase = new URL(screenshotUrl).pathname;
      assert.ok(html.includes(`href="${pathWithBase}"`), `${route} links each screenshot to its full-size image`);
    }
    const faqSchema = schema['@graph'].find((item) => item['@type'] === 'FAQPage');
    assert.ok(faqSchema, `${route} has FAQPage JSON-LD`);
    const faqItems = faqSchema.mainEntity;
    assert.ok(Array.isArray(faqItems), `${route} schema contains FAQ items`);
    assert.equal(faqItems.length, 6, `${route} schema has six FAQs`);
    assert.equal((html.match(/<details>/g) ?? []).length, 6, `${route} has six visible FAQs`);
    assert.ok(html.includes(`id=${packageIds[game]}`), `${route} links to the expected Play Store package`);
  }
}

for (const asset of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
  await stat(path.join(dist, asset));
}

const publicVerificationFile = await readFile(path.join(root, 'public', searchConsoleFile));
const builtVerificationFile = await readFile(path.join(dist, searchConsoleFile));
assert.ok(publicVerificationFile.equals(builtVerificationFile), 'Google Search Console verification file is copied unchanged');

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
assert.equal((sitemap.match(/<url>/g) ?? []).length, 35, 'sitemap contains all localized pages');
for (const route of pagePaths) {
  const expected = `${origin}${publicBase}${route}`;
  assert.ok(sitemap.includes(expected), `sitemap contains ${route}`);
}

console.log(`Verified ${pagePaths.length} pages, ${games.length * languages.length} game schema sets, six visible/schema FAQs per game page, local image links and crawler files.`);
