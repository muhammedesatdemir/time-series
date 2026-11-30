import { mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const sourceDir = path.join(root, 'assets-src');
const outputDir = path.join(root, 'public', 'images', 'games');

const assets = [
  {
    game: 'time-thief',
    icon: 'icon.png',
  },
  {
    game: 'slow-dodge',
    icon: 'icon.png',
  },
  {
    game: 'time-market',
    icon: 'favicon.svg',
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

for (const asset of assets) {
  const gameDir = path.join(outputDir, asset.game);
  const sourceGameDir = path.join(sourceDir, asset.game);
  const sourceIcon = path.join(sourceGameDir, asset.icon);
  const sourceChest = path.join(sourceGameDir, 'vault-chest.png');
  const sourceOpenChest = path.join(sourceGameDir, 'vault-open.png');
  await mkdir(gameDir, { recursive: true });
  if (asset.icon.endsWith('.svg')) {
    await copyFile(sourceIcon, path.join(gameDir, 'icon.svg'));
  }
  await optimize(sourceIcon, path.join(gameDir, 'icon.webp'), 512);
  await optimize(sourceChest, path.join(gameDir, 'vault-chest.webp'), 512);
  await optimize(sourceOpenChest, path.join(gameDir, 'vault-open.webp'), 512);
}

const studioIcons = await Promise.all(
  assets.map((asset) =>
    sharp(
      asset.icon.endsWith('.svg')
        ? path.join(outputDir, asset.game, 'icon.svg')
        : path.join(outputDir, asset.game, 'icon.webp'),
    )
      .resize(112, 112, { fit: 'contain' })
      .png()
      .toBuffer(),
  ),
);
const studioDir = path.join(root, 'public', 'images', 'og');
await mkdir(studioDir, { recursive: true });
/** @type {Record<string, [string, string]>} */
const gameLabels = {
  'time-market': ['TIME MARKET', 'Timing arcade · Android'],
  'time-thief': ['TIME THIEF', 'Precision arcade · Android'],
  'slow-dodge': ['SLOW DODGE', 'Laser arcade · Android'],
};
for (const [index, asset] of assets.entries()) {
  const [name, subtitle] = gameLabels[asset.game];
  const card = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#060b14"/>
      <path d="M0 500H1200" stroke="#1a283a" stroke-width="1"/>
      <text x="92" y="185" fill="#f3f6fb" font-family="Arial,sans-serif" font-size="54" font-weight="700" letter-spacing="2">DEMRIVO</text>
      <text x="95" y="230" fill="#a7b3c5" font-family="Arial,sans-serif" font-size="20" letter-spacing="6">TIME SERIES</text>
      <text x="92" y="350" fill="#f3f6fb" font-family="Arial,sans-serif" font-size="48" font-weight="700">${name}</text>
      <text x="95" y="405" fill="#a7b3c5" font-family="Arial,sans-serif" font-size="24">${subtitle}</text>
      <text x="95" y="555" fill="#8190a5" font-family="Arial,sans-serif" font-size="20">GOOGLE PLAY · ${asset.game.toUpperCase()}</text>
      <rect x="790" y="115" width="310" height="310" rx="34" fill="#0b1320" stroke="#243248" stroke-width="2"/>
    </svg>
  `);
  const ogIcon = await sharp(studioIcons[index]).resize(208, 208, { fit: 'contain' }).png().toBuffer();
  await sharp(card)
    .composite([{ input: ogIcon, left: 841, top: 166 }])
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
