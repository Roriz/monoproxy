// Deterministic rendering of Drácula cover, panoramic hero backdrop, and page-1-safe social card
// using Caspar David Friedrich's Abtei im Eichwald (1809–1810, Alte Nationalgalerie Berlin, Public Domain).
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../../', import.meta.url));
const paintingPath = process.argv[2];
if (!paintingPath) {
  throw new Error('Usage: node scripts/web-guide/build-dracula-assets.mjs <friedrich-abbey.jpg>');
}

const series = 'dracula';
const title = 'Drácula';
const author = 'Bram Stoker';
const edition = 'Texto integral de 1897 · Standard Ebooks (domínio público) · guia em português';

const paintingBytes = await readFile(paintingPath);
const directory = resolve(root, `src/enrichreader.com/static/guia/${series}`);
const artDir = resolve(root, `src/enrichreader.com/static/guia-assets/${series}`);
const work = await mkdtemp(join(tmpdir(), 'dracula-assets-'));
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
  // 1. Archival Gothic cover SVG (600x900) framing Friedrich's ruined Gothic abbey & crescent moon.
  const artB64 = `data:image/jpeg;base64,${paintingBytes.toString('base64')}`;
  const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#140c0d"/>
        <stop offset="100%" stop-color="#0b0708"/>
      </linearGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#12080a" stop-opacity="0.1"/>
        <stop offset="70%" stop-color="#12080a" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#0b0708" stop-opacity="0.92"/>
      </linearGradient>
      <clipPath id="artFrame"><rect x="34" y="34" width="532" height="584" rx="3"/></clipPath>
    </defs>
    <rect width="600" height="900" fill="url(#bg)"/>
    <rect x="18" y="18" width="564" height="864" fill="none" stroke="#c23b3b" stroke-opacity="0.45" stroke-width="1.5"/>
    <image href="${artB64}" x="34" y="34" width="532" height="584" preserveAspectRatio="xMidYMid slice" clip-path="url(#artFrame)"/>
    <rect x="34" y="34" width="532" height="584" fill="url(#fade)" clip-path="url(#artFrame)"/>
    <rect x="34" y="34" width="532" height="584" fill="none" stroke="#c23b3b" stroke-opacity="0.55" stroke-width="1"/>
    <line x1="220" y1="654" x2="380" y2="654" stroke="#c23b3b" stroke-opacity="0.7" stroke-width="1"/>
    <text x="300" y="644" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="600" letter-spacing="4" fill="#df6b6b">GÓTICO · 1897</text>
    <text x="300" y="734" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="72" font-weight="600" letter-spacing="4" fill="#f6eeee">${xml(title.toUpperCase())}</text>
    <text x="300" y="794" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="25" letter-spacing="4" fill="#cbb6b6">${xml(author.toUpperCase())}</text>
    <text x="300" y="852" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="12" letter-spacing="1.5" fill="#927d7d">CASPAR DAVID FRIEDRICH (1810)</text>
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

  // 2. Optimize panoramic Friedrich abbey backdrop into /guia-assets/dracula/banner.webp
  const bannerWebp = join(artDir, 'banner.webp');
  await run('magick', [paintingPath, '-resize', '1600x900^', '-gravity', 'center', '-extent', '1600x900', '-strip', '-quality', '80', bannerWebp]);

  // 3. Render page-1-safe 1200x630 WhatsApp/OG card.
  const coverRendered = await readFile(join(work, 'shelf.png'));
  const coverPngB64 = `data:image/png;base64,${coverRendered.toString('base64')}`;
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <filter id="blur"><feGaussianBlur stdDeviation="12"/></filter>
      <linearGradient id="vig" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0b0607" stop-opacity="0.88"/>
        <stop offset="55%" stop-color="#14090b" stop-opacity="0.76"/>
        <stop offset="100%" stop-color="#0b0607" stop-opacity="0.9"/>
      </linearGradient>
      <clipPath id="cclip"><rect x="112" y="102" width="284" height="426" rx="8"/></clipPath>
    </defs>
    <rect width="1200" height="630" fill="#0b0607"/>
    <image href="${artB64}" x="-40" y="-40" width="1280" height="710" preserveAspectRatio="xMidYMid slice" filter="url(#blur)" opacity="0.62"/>
    <rect width="1200" height="630" fill="url(#vig)"/>
    <image href="${coverPngB64}" x="112" y="102" width="284" height="426" clip-path="url(#cclip)"/>
    <rect x="112" y="102" width="284" height="426" rx="8" fill="none" stroke="#c23b3b" stroke-opacity="0.6" stroke-width="2"/>
    <rect x="462" y="138" width="270" height="38" rx="19" fill="#1d0d0f" stroke="#c23b3b" stroke-opacity="0.7" stroke-width="1.5"/>
    <text x="597" y="163" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="600" letter-spacing="2.5" fill="#eb8282">GUIA SEM SPOILER</text>
    <text x="462" y="268" font-family="Cinzel,Georgia,serif" font-size="82" font-weight="600" letter-spacing="4" fill="#f7efef">${xml(title.toUpperCase())}</text>
    <text x="462" y="326" font-family="Inter,Arial,sans-serif" font-size="28" fill="#d3bebe">de ${xml(author)}</text>
    <text x="462" y="378" font-family="Inter,Arial,sans-serif" font-size="21" fill="#a89393">Marque seu capítulo e veja só o que já apareceu.</text>
    <rect x="462" y="426" width="330" height="60" rx="8" fill="#9a2626"/>
    <text x="627" y="464" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="600" fill="#ffffff">Abrir wiki sem spoiler →</text>
    <text x="1148" y="594" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="18" fill="#a89393">enrichreader.com/guia/dracula</text>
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
      cover_sha256: createHash('sha256').update(paintingBytes).digest('hex'),
      banner_sha256: createHash('sha256').update(paintingBytes).digest('hex'),
    },
    app_published: false,
    default_position: { l: 1, c: '5' },
    links: existing.links ?? [
      { kind: 'site', label: 'Ler esta edição · Standard Ebooks', url: 'https://standardebooks.org/ebooks/bram-stoker/dracula' },
    ],
    assets,
    visual: {
      archetype: 'grimdark-embers',
      hero_backdrop_url: `/guia-assets/${series}/banner.webp`,
      hero_backdrop_credit: 'Caspar David Friedrich (1810 · Domínio Público)',
      accent_override: '#c23b3b',
    },
    same_as: {
      book: ['https://pt.wikipedia.org/wiki/Dr%C3%A1cula', 'https://en.wikipedia.org/wiki/Dracula'],
      authors: { 'Bram Stoker': ['https://pt.wikipedia.org/wiki/Bram_Stoker'] },
    },
    public_domain_example: true,
    example_basis: 'Obra em domínio público (1897); guia sem spoiler traduzido para português.',
  };
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log('Generated Drácula assets:', JSON.stringify(assets, null, 2));
} finally {
  await rm(work, { recursive: true, force: true });
}
