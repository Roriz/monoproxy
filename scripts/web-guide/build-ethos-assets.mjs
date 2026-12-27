// Deterministic rendering of ETHOS private-preview cover sizes and page-1-safe social card
// using Vitor Custódio's official Quatim cover artwork (never AI-generated).
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../../', import.meta.url));
const coverPath = process.argv[2];
if (!coverPath) {
  throw new Error('Usage: node scripts/web-guide/build-ethos-assets.mjs <ethos-cover.jpg>');
}

const series = 'ethos';
const title = 'ETHOS';
const author = 'Vitor Custódio';
const edition = 'Quatim · 26 capítulos publicados (Prólogo ao Cap. 24)';

const coverBytes = await readFile(coverPath);
const directory = resolve(root, `src/enrichreader.com/static/guia/${series}`);
const work = await mkdtemp(join(tmpdir(), 'ethos-assets-'));
const xml = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[ch]);
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 8);

await mkdir(directory, { recursive: true });

async function publish(file, name, width, height, type) {
  const data = await readFile(file);
  const filename = `${name}-${hash(data)}.${type === 'image/jpeg' ? 'jpg' : 'webp'}`;
  await writeFile(join(directory, filename), data);
  return { path: `/guia/${series}/${filename}`, width, height, type, bytes: data.length };
}

try {
  // 1. Scale Vitor's exact official 2:3 cover (1200x1800) with zero cropping.
  const assets = {};
  for (const [name, width, height] of [['thumb', 48, 72], ['cover', 192, 288], ['about', 144, 216], ['shelf', 512, 768]]) {
    const webp = join(work, `${name}.webp`);
    await run('magick', [coverPath, '-resize', `${width}x${height}^`, '-gravity', 'center', '-extent', `${width}x${height}`, '-strip', '-quality', '88', webp]);
    assets[name] = await publish(webp, `cover-${name}`, width, height, 'image/webp');
  }

  // 2. Render page-1-safe 1200x630 private preview WhatsApp/OG card in litrpg-arcane style.
  const coverPng = join(work, 'shelf.png');
  await run('magick', [coverPath, '-resize', '512x768^', '-gravity', 'center', '-extent', '512x768', '-strip', coverPng]);
  const coverPngB64 = `data:image/png;base64,${(await readFile(coverPng)).toString('base64')}`;

  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <filter id="blur"><feGaussianBlur stdDeviation="20"/></filter>
      <linearGradient id="vig" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#090e17" stop-opacity="0.88"/>
        <stop offset="55%" stop-color="#0d1522" stop-opacity="0.80"/>
        <stop offset="100%" stop-color="#080d15" stop-opacity="0.93"/>
      </linearGradient>
      <radialGradient id="glow" cx="25%" cy="50%" r="48%">
        <stop offset="0%" stop-color="#2da8e8" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#2da8e8" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="cclip"><rect x="112" y="102" width="284" height="426" rx="6"/></clipPath>
    </defs>
    <rect width="1200" height="630" fill="#090e17"/>
    <image href="${coverPngB64}" x="-40" y="-120" width="1280" height="880" preserveAspectRatio="xMidYMid slice" filter="url(#blur)" opacity="0.52"/>
    <rect width="1200" height="630" fill="url(#vig)"/>
    <rect width="1200" height="630" fill="url(#glow)"/>
    <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#2da8e8" stroke-opacity="0.22" stroke-width="1"/>
    <path d="M24 58 L24 24 L58 24 M1142 24 L1176 24 L1176 58 M24 572 L24 606 L58 606 M1142 606 L1176 606 L1176 572" fill="none" stroke="#2da8e8" stroke-opacity="0.72" stroke-width="2.5"/>
    <image href="${coverPngB64}" x="112" y="102" width="284" height="426" clip-path="url(#cclip)"/>
    <rect x="112" y="102" width="284" height="426" rx="6" fill="none" stroke="#2da8e8" stroke-opacity="0.65" stroke-width="2"/>
    <rect x="462" y="136" width="388" height="38" rx="4" fill="#101c2d" stroke="#2da8e8" stroke-opacity="0.72" stroke-width="1.5"/>
    <text x="656" y="161" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="2.4" fill="#67c7f7">PRÉVIA PRIVADA · GUIA SEM SPOILER</text>
    <text x="462" y="274" font-family="Oswald,Inter,Arial,sans-serif" font-size="92" font-weight="700" letter-spacing="6" fill="#f3f8fc">${xml(title)}</text>
    <text x="462" y="330" font-family="Inter,Arial,sans-serif" font-size="28" fill="#c6d7e6">de ${xml(author)}</text>
    <text x="462" y="382" font-family="Inter,Arial,sans-serif" font-size="21" fill="#95aec4">Marque seu capítulo e veja só o que já apareceu.</text>
    <rect x="462" y="430" width="346" height="58" rx="5" fill="#1b7fb5"/>
    <text x="635" y="467" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="23" font-weight="600" fill="#ffffff">Abrir prévia sem spoiler →</text>
    <text x="1146" y="586" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="17" fill="#7d98b0">EnrichReader · Prévia para o autor</text>
  </svg>`;
  const ogSvgFile = join(work, 'og.svg'), ogPng = join(work, 'og.png'), ogJpg = join(work, 'og.jpg');
  await writeFile(ogSvgFile, ogSvg);
  await run('rsvg-convert', [ogSvgFile, '-o', ogPng]);
  await run('magick', [ogPng, '-strip', '-quality', '85', ogJpg]);
  assets.og = await publish(ogJpg, 'og-private', 1200, 630, 'image/jpeg');
  if (assets.og.bytes > 300 * 1024) throw new Error('Social card exceeds 300 KB');

  const manifestPath = resolve(root, `src/enrichreader.com/data/web-guide/${series}-presentation.json`);
  let existing = {};
  try { existing = JSON.parse(await readFile(manifestPath, 'utf8')); }
  catch (err) { if (err.code !== 'ENOENT') throw err; }

  const blurb = [
    'Há muito tempo, o mundo foi salvo pelos Sete Heróis, guerreiros escolhidos pelos próprios deuses para enfrentar o temido Deus do Medo e seu exército de monstros. Ao menos, é assim que a história é contada.',
    'Alguns anos depois, Ethos leva uma vida simples com sua família, longe das grandes cidades e das antigas lendas. Tudo muda quando ele conhece um professor excêntrico — e começa a perceber contradições em tudo o que aprendeu sobre magia, sobre o mundo e sobre os Sete Heróis.',
  ].join('\n\n');

  const manifest = {
    ...existing,
    source: {
      edition,
      cover_sha256: createHash('sha256').update(coverBytes).digest('hex'),
    },
    app_published: false,
    approval_open: false,
    fundador: true,
    preview_intro: 'Li ETHOS na Quatim e montei isto a partir dos capítulos publicados.',
    blurb,
    blurb_approved: false,
    default_position: existing.default_position ?? { l: 1, c: '5' },
    links: existing.links ?? [
      { kind: 'site', label: 'Ler ETHOS na Quatim', url: 'https://quatim.com.br/work/ethos' },
    ],
    assets,
    visual: {
      archetype: 'litrpg-arcane',
      accent_override: '#2da8e8',
    },
  };
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log('Generated ETHOS assets:', JSON.stringify(assets, null, 2));
} finally {
  await rm(work, { recursive: true, force: true });
}
