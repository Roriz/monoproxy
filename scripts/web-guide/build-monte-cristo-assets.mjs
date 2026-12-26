// Deterministic rendering of O Conde de Monte Cristo cover, panoramic hero backdrop, and page-1-safe social card
// using verified public-domain Marseille paintings by Félix Ziem (1821–1911) and Claude-Joseph Vernet (1714–1789).
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../../', import.meta.url));
const coverArtPath = process.argv[2];
const bannerArtPath = process.argv[3];
if (!coverArtPath || !bannerArtPath) {
  throw new Error('Usage: node scripts/web-guide/build-monte-cristo-assets.mjs <cover-painting.jpg> <banner-painting.jpg>');
}

const series = 'o-conde-de-monte-cristo';
const titleLine1 = 'O Conde de';
const titleLine2 = 'Monte Cristo';
const author = 'Alexandre Dumas';
const edition = 'Texto integral de 1844 · Standard Ebooks (domínio público) · guia em português';

const coverArtBytes = await readFile(coverArtPath);
const bannerArtBytes = await readFile(bannerArtPath);
const directory = resolve(root, `src/enrichreader.com/static/guia/${series}`);
const artDir = resolve(root, `src/enrichreader.com/static/guia-assets/${series}`);
const work = await mkdtemp(join(tmpdir(), 'monte-cristo-assets-'));
const xml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[ch]);
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 8);

await mkdir(directory, { recursive: true });
await mkdir(artDir, { recursive: true });

async function publish(file, name, width, height, type) {
  const data = await readFile(file);
  const filename = `${name}-${hash(data)}.${type === 'image/jpeg' ? 'jpg' : 'webp'}`;
  await writeFile(join(directory, filename), data);
  return { path: `/guia/${series}/${filename}`, width, height, type, bytes: data.length };
}

try {
  // 1. Archival editorial cover SVG (600x900) framing Félix Ziem's Quai Saint-Jean à Marseille.
  const coverB64 = `data:image/jpeg;base64,${coverArtBytes.toString('base64')}`;
  const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0d1520"/>
        <stop offset="100%" stop-color="#080d14"/>
      </linearGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a121c" stop-opacity="0.08"/>
        <stop offset="70%" stop-color="#0a121c" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#080d14" stop-opacity="0.9"/>
      </linearGradient>
      <clipPath id="artFrame"><rect x="34" y="34" width="532" height="538" rx="4"/></clipPath>
    </defs>
    <rect width="600" height="900" fill="url(#bg)"/>
    <rect x="18" y="18" width="564" height="864" fill="none" stroke="#68a7d6" stroke-opacity="0.42" stroke-width="1.5"/>
    <image href="${coverB64}" x="34" y="34" width="532" height="538" preserveAspectRatio="xMidYMid slice" clip-path="url(#artFrame)"/>
    <rect x="34" y="34" width="532" height="538" fill="url(#fade)" clip-path="url(#artFrame)"/>
    <rect x="34" y="34" width="532" height="538" fill="none" stroke="#68a7d6" stroke-opacity="0.55" stroke-width="1"/>
    <line x1="210" y1="612" x2="390" y2="612" stroke="#68a7d6" stroke-opacity="0.65" stroke-width="1"/>
    <text x="300" y="602" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="600" letter-spacing="4" fill="#89bee6">ROMANCE · 1844</text>
    <text x="300" y="684" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="56" font-weight="600" fill="#f2f6fa">${xml(titleLine1)}</text>
    <text x="300" y="750" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="60" font-weight="600" fill="#f2f6fa">${xml(titleLine2)}</text>
    <text x="300" y="808" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="25" letter-spacing="3" fill="#b7cadc">${xml(author.toUpperCase())}</text>
    <text x="300" y="856" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="12" letter-spacing="1.5" fill="#7f95aa">MARSELHA · FÉLIX ZIEM (SÉC. XIX)</text>
  </svg>`;
  const coverSvgFile = join(work, 'cover.svg');
  await writeFile(coverSvgFile, coverSvg);

  const assets = {};
  for (const [name, width, height] of [['thumb', 48, 72], ['cover', 192, 288], ['about', 144, 216], ['shelf', 512, 768]]) {
    const png = join(work, `${name}.png`), webp = join(work, `${name}.webp`);
    await run('rsvg-convert', ['-w', String(width), '-h', String(height), coverSvgFile, '-o', png]);
    await run('magick', [png, '-strip', '-quality', '86', webp]);
    assets[name] = await publish(webp, `cover-${name}`, width, height, 'image/webp');
  }

  // 2. Optimize panoramic 1754 Vernet Marseille harbor backdrop into /guia-assets/o-conde-de-monte-cristo/banner.webp
  const bannerWebp = join(artDir, 'banner.webp');
  await run('magick', [bannerArtPath, '-resize', '1600x900^', '-gravity', 'center', '-extent', '1600x900', '-strip', '-quality', '80', bannerWebp]);

  // 3. Render page-1-safe 1200x630 WhatsApp/OG card.
  const bannerB64 = `data:image/jpeg;base64,${bannerArtBytes.toString('base64')}`;
  const coverRendered = await readFile(join(work, 'shelf.png'));
  const coverPngB64 = `data:image/png;base64,${coverRendered.toString('base64')}`;
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <filter id="blur"><feGaussianBlur stdDeviation="12"/></filter>
      <linearGradient id="vig" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#070c12" stop-opacity="0.88"/>
        <stop offset="55%" stop-color="#0b131d" stop-opacity="0.76"/>
        <stop offset="100%" stop-color="#070c12" stop-opacity="0.9"/>
      </linearGradient>
      <clipPath id="cclip"><rect x="104" y="102" width="284" height="426" rx="12"/></clipPath>
    </defs>
    <rect width="1200" height="630" fill="#080d14"/>
    <image href="${bannerB64}" x="-40" y="-40" width="1280" height="710" preserveAspectRatio="xMidYMid slice" filter="url(#blur)" opacity="0.65"/>
    <rect width="1200" height="630" fill="url(#vig)"/>
    <image href="${coverPngB64}" x="104" y="102" width="284" height="426" clip-path="url(#cclip)"/>
    <rect x="104" y="102" width="284" height="426" rx="12" fill="none" stroke="#68a7d6" stroke-opacity="0.55" stroke-width="2"/>
    <rect x="448" y="120" width="270" height="38" rx="19" fill="#101c2a" stroke="#68a7d6" stroke-opacity="0.65" stroke-width="1.5"/>
    <text x="583" y="145" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="600" letter-spacing="2.5" fill="#8cc4ee">GUIA SEM SPOILER</text>
    <text x="448" y="226" font-family="Playfair Display,Georgia,serif" font-size="64" font-weight="600" fill="#f3f7fb">${xml(titleLine1)}</text>
    <text x="448" y="294" font-family="Playfair Display,Georgia,serif" font-size="68" font-weight="600" fill="#f3f7fb">${xml(titleLine2)}</text>
    <text x="448" y="348" font-family="Inter,Arial,sans-serif" font-size="27" fill="#c0d2e3">de ${xml(author)}</text>
    <text x="448" y="398" font-family="Inter,Arial,sans-serif" font-size="21" fill="#8ea4b8">Marque seu capítulo e veja só o que já apareceu.</text>
    <rect x="448" y="442" width="320" height="60" rx="12" fill="#2c6c9c"/>
    <text x="608" y="480" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="600" fill="#ffffff">Abrir wiki sem spoiler →</text>
    <text x="1148" y="594" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="18" fill="#8ea4b8">enrichreader.com/guia/o-conde-de-monte-cristo</text>
  </svg>`;
  const ogSvgFile = join(work, 'og.svg'), ogPng = join(work, 'og.png'), ogJpg = join(work, 'og.jpg');
  await writeFile(ogSvgFile, ogSvg);
  await run('rsvg-convert', [ogSvgFile, '-o', ogPng]);
  await run('magick', [ogPng, '-strip', '-quality', '85', ogJpg]);
  assets.og = await publish(ogJpg, 'og-public-domain', 1200, 630, 'image/jpeg');
  if (assets.og.bytes > 300 * 1024) throw new Error('Social card exceeds 300 KB');

  const manifestPath = resolve(root, `src/enrichreader.com/data/web-guide/${series}-presentation.json`);
  let existing = {};
  try { existing = JSON.parse(await readFile(manifestPath, 'utf8')); }
  catch (err) { if (err.code !== 'ENOENT') throw err; }

  const manifest = {
    ...existing,
    source: {
      edition,
      cover_sha256: createHash('sha256').update(coverArtBytes).digest('hex'),
      banner_sha256: createHash('sha256').update(bannerArtBytes).digest('hex'),
    },
    app_published: false,
    default_position: { l: 1, c: '6' },
    links: existing.links ?? [
      { kind: 'site', label: 'Ler esta edição · Standard Ebooks', url: 'https://standardebooks.org/ebooks/alexandre-dumas/the-count-of-monte-cristo/chapman-and-hall' },
    ],
    assets,
    visual: {
      archetype: 'literary-noir',
      hero_backdrop_url: `/guia-assets/${series}/banner.webp`,
      hero_backdrop_credit: 'Claude-Joseph Vernet (1754 · Domínio Público)',
      accent_override: '#5a9ec9',
    },
    same_as: {
      book: ['https://pt.wikipedia.org/wiki/O_Conde_de_Monte_Cristo', 'https://en.wikipedia.org/wiki/The_Count_of_Monte_Cristo'],
      authors: { 'Alexandre Dumas': ['https://pt.wikipedia.org/wiki/Alexandre_Dumas'] },
    },
    public_domain_example: true,
    example_basis: 'Obra em domínio público (1844); guia sem spoiler traduzido para português.',
  };
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log('Generated O Conde de Monte Cristo assets:', JSON.stringify(assets, null, 2));
} finally {
  await rm(work, { recursive: true, force: true });
}
