import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const languages = ['en', 'tr', 'de', 'es', 'pt'];
/** @type {Array<'time-market' | 'time-thief' | 'slow-dodge'>} */
const games = ['time-market', 'time-thief', 'slow-dodge'];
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
    /** @type {{ '@graph': Array<{ '@type': string; mainEntity?: unknown[] }> }} */
    const schema = JSON.parse(schemaScript[1]);
    assert.ok(schema['@graph'].some((item) => item['@type'] === 'VideoGame'), `${route} has VideoGame JSON-LD`);
    assert.ok(schema['@graph'].some((item) => item['@type'] === 'SoftwareApplication'), `${route} has SoftwareApplication JSON-LD`);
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

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
assert.equal((sitemap.match(/<url>/g) ?? []).length, 35, 'sitemap contains all localized pages');
for (const route of pagePaths) {
  const expected = `${origin}${publicBase}${route}`;
  assert.ok(sitemap.includes(expected), `sitemap contains ${route}`);
}

console.log(`Verified ${pagePaths.length} pages, ${games.length * languages.length} game schema sets, six visible/schema FAQs per game page, local image links and crawler files.`);
