// Deterministic rendering of O Cortiço cover, panoramic hero backdrop, and page-1-safe social card
// using verified public-domain 19th-century Rio de Janeiro paintings by Nicola Antonio Facchinetti (1824–1900).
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
  throw new Error('Usage: node scripts/web-guide/build-o-cortico-assets.mjs <cover-painting.jpg> <banner-painting.jpg>');
}

const series = 'o-cortico';
const title = 'O Cortiço';
const author = 'Aluísio Azevedo';
const edition = 'Texto integral de 1890 · Wikisource (domínio público)';

const coverArtBytes = await readFile(coverArtPath);
const bannerArtBytes = await readFile(bannerArtPath);
const directory = resolve(root, `src/enrichreader.com/static/guia/${series}`);
const artDir = resolve(root, `src/enrichreader.com/static/guia-assets/${series}`);
const work = await mkdtemp(join(tmpdir(), 'o-cortico-assets-'));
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
  // 1. Build archival editorial cover SVG (600x900) framing Facchinetti's 1892 Rio painting.
  const coverB64 = `data:image/jpeg;base64,${coverArtBytes.toString('base64')}`;
  const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#19140f"/>
        <stop offset="100%" stop-color="#0e0b08"/>
      </linearGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#14100c" stop-opacity="0.1"/>
        <stop offset="72%" stop-color="#14100c" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#100d09" stop-opacity="0.88"/>
      </linearGradient>
      <clipPath id="artFrame"><rect x="34" y="34" width="532" height="584" rx="4"/></clipPath>
    </defs>
    <rect width="600" height="900" fill="url(#bg)"/>
    <rect x="18" y="18" width="564" height="864" fill="none" stroke="#c89b3c" stroke-opacity="0.38" stroke-width="1.5"/>
    <image href="${coverB64}" x="34" y="34" width="532" height="584" preserveAspectRatio="xMidYMid slice" clip-path="url(#artFrame)"/>
    <rect x="34" y="34" width="532" height="584" fill="url(#fade)" clip-path="url(#artFrame)"/>
    <rect x="34" y="34" width="532" height="584" fill="none" stroke="#c89b3c" stroke-opacity="0.55" stroke-width="1"/>
    <line x1="220" y1="654" x2="380" y2="654" stroke="#c89b3c" stroke-opacity="0.65" stroke-width="1"/>
    <text x="300" y="644" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="600" letter-spacing="4" fill="#d9b25f">ROMANCE · 1890</text>
    <text x="300" y="732" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="68" font-weight="600" fill="#f6efe2">${xml(title)}</text>
    <text x="300" y="794" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="27" letter-spacing="3" fill="#d4c3a3">${xml(author.toUpperCase())}</text>
    <text x="300" y="852" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="12" letter-spacing="1.5" fill="#9a8b72">RIO DE JANEIRO · N. A. FACCHINETTI (1892)</text>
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

  // 2. Optimize panoramic 1884 Facchinetti hero backdrop into /guia-assets/o-cortico/banner.webp
  const bannerWebp = join(artDir, 'banner.webp');
  await run('magick', [bannerArtPath, '-resize', '1600x900^', '-gravity', 'center', '-extent', '1600x900', '-strip', '-quality', '80', bannerWebp]);

  // 3. Render page-1-safe 1200x630 WhatsApp/OG card with warm literary-noir atmosphere.
  const bannerB64 = `data:image/jpeg;base64,${bannerArtBytes.toString('base64')}`;
  const coverRendered = await readFile(join(work, 'shelf.png'));
  const coverPngB64 = `data:image/png;base64,${coverRendered.toString('base64')}`;
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
      <linearGradient id="vig" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0d0a07" stop-opacity="0.88"/>
        <stop offset="55%" stop-color="#140f0a" stop-opacity="0.76"/>
        <stop offset="100%" stop-color="#0d0a07" stop-opacity="0.9"/>
      </linearGradient>
      <clipPath id="cclip"><rect x="112" y="102" width="284" height="426" rx="12"/></clipPath>
    </defs>
    <rect width="1200" height="630" fill="#0e0b08"/>
    <image href="${bannerB64}" x="-40" y="-40" width="1280" height="710" preserveAspectRatio="xMidYMid slice" filter="url(#blur)" opacity="0.65"/>
    <rect width="1200" height="630" fill="url(#vig)"/>
    <image href="${coverPngB64}" x="112" y="102" width="284" height="426" clip-path="url(#cclip)"/>
    <rect x="112" y="102" width="284" height="426" rx="12" fill="none" stroke="#c89b3c" stroke-opacity="0.55" stroke-width="2"/>
    <rect x="462" y="138" width="270" height="38" rx="19" fill="#1e170f" stroke="#c89b3c" stroke-opacity="0.65" stroke-width="1.5"/>
    <text x="597" y="163" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="600" letter-spacing="2.5" fill="#e5bf6b">GUIA SEM SPOILER</text>
    <text x="462" y="266" font-family="Playfair Display,Georgia,serif" font-size="78" font-weight="600" fill="#f7f1e6">${xml(title)}</text>
    <text x="462" y="324" font-family="Inter,Arial,sans-serif" font-size="28" fill="#cfc3ae">de ${xml(author)}</text>
    <text x="462" y="376" font-family="Inter,Arial,sans-serif" font-size="21" fill="#a79880">Marque seu capítulo e veja só o que já apareceu.</text>
    <rect x="462" y="424" width="320" height="62" rx="12" fill="#9a7220"/>
    <text x="622" y="463" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="600" fill="#ffffff">Entrar no guia →</text>
    <text x="1148" y="594" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="18" fill="#a79880">enrichreader.com/guia/o-cortico</text>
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
    links: existing.links ?? [
      { kind: 'site', label: 'Ler esta edição · Wikisource', url: 'https://pt.wikisource.org/wiki/O_Corti%C3%A7o' },
    ],
    assets,
    visual: {
      archetype: 'literary-noir',
      hero_backdrop_url: `/guia-assets/${series}/banner.webp`,
      hero_backdrop_credit: 'Nicola Antonio Facchinetti (1884 · Domínio Público)',
      accent_override: '#c89b3c',
    },
    same_as: {
      book: ['https://pt.wikipedia.org/wiki/O_Corti%C3%A7o'],
      authors: { 'Aluísio Azevedo': ['https://pt.wikipedia.org/wiki/Alu%C3%ADsio_Azevedo'] },
    },
    public_domain_example: true,
    example_basis: 'Obra brasileira em domínio público (1890); sem vínculo ou aprovação do autor.',
  };
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log('Generated O Cortiço assets:', JSON.stringify(assets, null, 2));
} finally {
  await rm(work, { recursive: true, force: true });
}
