import { mkdir, readdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const sourceDir = path.join(root, 'assets-src');
const outputDir = path.join(root, 'public', 'images', 'games');

const assets = [
  {
    game: 'time-market',
    icon: 'play-icon.png',
    favicon: 'favicon.svg',
    featureGraphic: 'feature-graphic.jpg',
    screenshotDir: 'zaman_borsasi',
    screenshots: {
      en: ['en_1.jpg', 'en_2.jpg', 'en_3.jpg', 'en_4.jpg'],
      tr: ['tr_1.jpg', 'tr_2.jpg', 'tr_3.jpg', 'tr_4.jpg'],
      de: ['de_1.jpg', 'de_2.jpg', 'de_3.jpg', 'de_4.jpg'],
      es: ['es_1.jpg', 'es_2.jpg', 'es_3.jpg', 'es_4.jpg'],
      pt: ['pr_1.jpg', 'pr_2.jpg', 'pr_3.jpg', 'pr_4.jpg'],
    },
  },
  {
    game: 'time-thief',
    icon: 'play-icon.png',
    favicon: null,
    featureGraphic: 'feature-graphic.jpg',
    screenshotDir: 'saniye_hirsizi',
    screenshots: {
      en: ['en_1.jpg', 'en_2.jpg', 'en_3.jpg', 'en_4.jpg', 'en_5.jpg'],
      tr: ['tr_1.jpg', 'tr_2.jpg', 'tr_3.jpg', 'tr_4.jpg', 'tr_5.jpg'],
      es: ['es_1.jpg', 'es_2.jpg', 'es_3.jpg', 'es_4.jpg', 'es_5.jpg'],
      pt: ['port_1.jpg', 'port_2.jpg', 'port_3.jpg', 'port_4.jpg', 'port_5.jpg'],
    },
  },
  {
    game: 'slow-dodge',
    icon: 'play-icon.png',
    favicon: null,
    featureGraphic: 'feature-graphic.jpg',
    screenshotDir: 'slow_dodge',
    screenshots: {
      en: ['en-1.jpg', 'en-2.jpg', 'en-3.jpg', 'en-4.jpg'],
      tr: ['tr-1.jpg', 'tr-2.jpg', 'tr-3.jpg', 'tr-4.jpg'],
      de: ['de-1.jpg', 'de-2.jpg', 'de-3.jpg', 'de-4.jpg'],
      es: ['es-1.jpg', 'es-2.jpg', 'es-3.jpg', 'es-4.jpg'],
      pt: ['pr-1.jpg', 'pr-2.jpg', 'pr-3.jpg', 'pr-4.jpg'],
    },
  },
];

/**
 * @param {string} input
 * @param {string} output
 * @param {number} size
 */
async function optimize(input, output, size) {
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .resize(size, size, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(output);
}

/**
 * @param {string} input
 * @param {string} output
 */
async function optimizeFeatureGraphic(input, output) {
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .resize(1024, 500, { fit: 'cover', position: 'centre' })
    .webp({ quality: 84, effort: 5 })
    .toFile(output);
}

/**
 * @param {string} game
 * @param {string} language
 * @param {string} sourceDir
 * @param {string[]} screenshots
 */
async function optimizeScreenshots(game, language, sourceDir, screenshots) {
  let availableFiles;
  try {
    availableFiles = new Set(await readdir(sourceDir));
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') return;
    throw error;
  }

  for (const [index, screenshot] of screenshots.entries()) {
    if (!availableFiles.has(screenshot)) {
      throw new Error(`Missing ${game} screenshot source: ${path.join(sourceDir, screenshot)}`);
    }

    const output = path.join(root, 'public', 'screenshots', game, language, `${String(index + 1).padStart(2, '0')}.webp`);
    await mkdir(path.dirname(output), { recursive: true });
    await sharp(path.join(sourceDir, screenshot))
      .resize({ width: 1080, height: 1920, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(output);
  }
}

for (const asset of assets) {
  const gameDir = path.join(outputDir, asset.game);
  const sourceGameDir = path.join(sourceDir, asset.game);
  const sourceIcon = path.join(sourceGameDir, asset.icon);
  const sourceFeatureGraphic = path.join(sourceGameDir, asset.featureGraphic);
  const sourceFavicon = asset.favicon ? path.join(sourceGameDir, asset.favicon) : null;
  const sourceChest = path.join(sourceGameDir, 'vault-chest.png');
  const sourceOpenChest = path.join(sourceGameDir, 'vault-open.png');
  await mkdir(gameDir, { recursive: true });
  if (sourceFavicon) await copyFile(sourceFavicon, path.join(gameDir, 'icon.svg'));
  await optimize(sourceIcon, path.join(gameDir, 'icon.webp'), 512);
  await optimizeFeatureGraphic(sourceFeatureGraphic, path.join(gameDir, 'feature.webp'));
  await optimize(sourceChest, path.join(gameDir, 'vault-chest.webp'), 512);
  await optimize(sourceOpenChest, path.join(gameDir, 'vault-open.webp'), 512);
  for (const [language, screenshots] of Object.entries(asset.screenshots)) {
    await optimizeScreenshots(
      asset.game,
      language,
      path.join(root, 'gorseller', asset.screenshotDir),
      screenshots,
    );
  }
}

const studioIcons = await Promise.all(
  assets.map((asset) =>
    sharp(path.join(outputDir, asset.game, 'icon.webp'))
      .resize(112, 112, { fit: 'contain' })
      .png()
      .toBuffer(),
  ),
);
const studioDir = path.join(root, 'public', 'images', 'og');
await mkdir(studioDir, { recursive: true });
for (const asset of assets) {
  await sharp(path.join(outputDir, asset.game, 'feature.webp'))
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .png()
    .toFile(path.join(studioDir, `${asset.game}.png`));
}
const bannerSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#060b14"/>
    <path d="M0 500H1200" stroke="#1a283a" stroke-width="1"/>
    <text x="90" y="185" fill="#f3f6fb" font-family="Arial,sans-serif" font-size="58" font-weight="700" letter-spacing="3">DEMRIVO</text>
    <text x="94" y="230" fill="#a7b3c5" font-family="Arial,sans-serif" font-size="22" letter-spacing="7">TIME SERIES</text>
    <text x="94" y="330" fill="#a7b3c5" font-family="Arial,sans-serif" font-size="28">Three mobile games. Every second counts.</text>
    <text x="94" y="555" fill="#8190a5" font-family="Arial,sans-serif" font-size="20">TIME MARKET  ·  TIME THIEF  ·  SLOW DODGE</text>
    <rect x="792" y="108" width="310" height="310" rx="34" fill="#0b1320" stroke="#243248" stroke-width="2"/>
  </svg>
`);
await sharp(bannerSvg)
  .composite(
    studioIcons.map((input, index) => ({
      input,
      left: 825 + index * 86,
      top: index === 1 ? 220 : 207,
    })),
  )
  .png()
  .toFile(path.join(studioDir, 'studio.png'));
