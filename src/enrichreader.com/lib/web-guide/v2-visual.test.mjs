import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { guideLook, contrast, ARCHETYPES } from './look.mjs';
import { validateGuideConfig } from './config-validation.mjs';
import { renderGuide } from './guide.mjs';
import { entityArtAt, monogramOf } from './views.mjs';
import { createGuideServer } from './server.mjs';
import { tokenHash } from './access.mjs';
import { loadCatalog } from './catalog.mjs';

const baseGuide = JSON.parse(await readFile(new URL('../../data/web-guide/frankenstein.json', import.meta.url)));
baseGuide.context = JSON.parse(await readFile(new URL('../../data/web-guide/frankenstein-context.json', import.meta.url)));
baseGuide.presentation = JSON.parse(await readFile(new URL('../../data/web-guide/frankenstein-presentation.json', import.meta.url)));

test('all five genre archetypes and accent overrides preserve WCAG contrast and typography tokens', () => {
  for (const archetype of Object.keys(ARCHETYPES)) {
    for (const scheme of ['noite', 'papel']) {
      for (const accent_override of [undefined, '#c89b3c', '#24d1ff', '#b91c1c', '#f472b6', '#10b981']) {
        const look = guideLook({ archetype, scheme, ...(accent_override ? { accent_override } : {}) });
        assert.equal(look.archetype, archetype);
        assert.ok(contrast(look.colors['text-on-sapphire'], look.colors['brand-primary']) >= 4.5);
        assert.ok(contrast(look.colors['brand-primary'], look.colors['surface-base']) >= 3);
        assert.ok(contrast(look.colors['brand-accent'], look.colors['surface-base']) >= 4.5);
        assert.ok(contrast(look.colors['brand-accent'], look.colors['surface-elevated']) >= 4.5);
        assert.match(look.style, /--font-meta:/);
        assert.match(look.style, /--color-accent-glow:/);
      }
    }
  }
  assert.match(guideLook({ archetype: 'litrpg-arcane' }).style, /JetBrains Mono/);
  assert.match(guideLook({ archetype: 'grimdark-embers' }).style, /Cinzel/);
  assert.match(guideLook({ archetype: 'literary-noir' }).style, /Playfair Display/);
  for (const bad of [{ archetype: 'cyberpunk' }, { accent_override: 'red' }, { accent_override: '#12345' }, { accent_override: '#gggggg' }]) {
    assert.throws(() => guideLook(bad), /Invalid guide look/);
  }
});

test('visual and entity_art config validation enforces safe local paths, valid slugs and visible credits', () => {
  const valid = structuredClone(baseGuide);
  valid.presentation.visual = {
    archetype: 'grimdark-embers',
    cover_url: '/guia-assets/frankenstein/cover.webp',
    hero_backdrop_url: '/guia-assets/frankenstein/banner.webp',
    hero_backdrop_credit: '@artista',
    accent_override: '#c89b3c',
  };
  valid.presentation.entity_art = {
    'henry-clerval': {
      url: '/guia-assets/frankenstein/clerval.webp',
      credit: '@ilustrador',
      alt: 'Ilustração oficial de Henry Clerval',
    },
  };
  assert.doesNotThrow(() => validateGuideConfig(valid));

  const badArchetype = structuredClone(valid);
  badArchetype.presentation.visual.archetype = 'invalid-style';
  assert.throws(() => validateGuideConfig(badArchetype), /Invalid visual archetype/);

  const missingBackdropCredit = structuredClone(valid);
  delete missingBackdropCredit.presentation.visual.hero_backdrop_credit;
  assert.throws(() => validateGuideConfig(missingBackdropCredit), /artist credit/);

  const badURL = structuredClone(valid);
  badURL.presentation.visual.cover_url = 'https://evil.example/cover.webp';
  assert.throws(() => validateGuideConfig(badURL), /Invalid visual cover_url/);

  const traversal = structuredClone(valid);
  traversal.presentation.entity_art['henry-clerval'].url = '/guia-assets/frankenstein/../secret.webp';
  assert.throws(() => validateGuideConfig(traversal), /Invalid entity_art URL/);

  const unknownSlug = structuredClone(valid);
  unknownSlug.presentation.entity_art['nonexistent-entity'] = { url: '/guia-assets/frankenstein/x.webp', credit: '@a' };
  assert.throws(() => validateGuideConfig(unknownSlug), /Unknown entity_art slug/);

  const missingEntityCredit = structuredClone(valid);
  missingEntityCredit.presentation.entity_art['henry-clerval'].credit = '   ';
  assert.throws(() => validateGuideConfig(missingEntityCredit), /visible credit/);
});

test('licensed entity_art is strictly spoiler-gated across Wiki Home, Spotlight Strip and Dossier', () => {
  const withArt = structuredClone(baseGuide);
  withArt.presentation.visual = {
    archetype: 'litrpg-arcane',
    hero_backdrop_url: '/guia-assets/frankenstein/banner.webp',
    hero_backdrop_credit: '@capista',
    accent_override: '#3b82f6',
  };
  withArt.presentation.entity_art = {
    'henry-clerval': {
      url: '/guia-assets/frankenstein/clerval.webp',
      credit: '@ilustrador-clerval',
      alt: 'Ilustração oficial de Henry Clerval',
    },
  };

  // Clean Wiki Home defaults to Letters 1-4 (c=5): shows backdrop credit + inline slider, NEVER future Clerval art.
  const homeHTML = renderGuide(withArt, new URL('https://enrichreader.com/guia/frankenstein'));
  assert.match(homeHTML, /data-archetype="litrpg-arcane"/);
  assert.match(homeHTML, /class="wiki-banner"/);
  assert.match(homeHTML, /class="wiki-scope-bar"/);
  assert.match(homeHTML, /lido até a Carta 4/);
  assert.match(homeHTML, /Arte: @capista/);
  assert.doesNotMatch(homeHTML, /clerval\.webp|@ilustrador-clerval|Henry Clerval/);

  // Before Clerval debuts (c=5 -> completed ordinal 4, Clerval debuts at ordinal 6 / Cap. 2):
  const earlyHub = renderGuide(withArt, new URL('https://enrichreader.com/guia/frankenstein/mundo?l=1&c=5'));
  assert.doesNotMatch(earlyHub, /data-hub-spotlight|clerval\.webp|@ilustrador-clerval/);
  assert.match(earlyHub, /class="entity-visual entity-crest/);

  const earlyDossier = renderGuide(withArt, new URL('https://enrichreader.com/guia/frankenstein/pessoa/henry-clerval?l=1&c=5'));
  assert.match(earlyDossier, /Aparece mais à frente/);
  assert.doesNotMatch(earlyDossier, /clerval\.webp|@ilustrador-clerval/);

  // Explicit helper guard:
  assert.equal(entityArtAt(withArt, { slug: 'henry-clerval', first: 6, facts: { display_name: 'Henry Clerval' } }, { l: 1, c: '5' }), null);

  // After Clerval debuts (c=9 -> completed ordinal 8 >= 6):
  const laterHub = renderGuide(withArt, new URL('https://enrichreader.com/guia/frankenstein/mundo?l=1&c=9'));
  assert.match(laterHub, /data-hub-spotlight/);
  assert.match(laterHub, /clerval\.webp/);
  assert.match(laterHub, /Arte: @ilustrador-clerval/);

  const laterDossier = renderGuide(withArt, new URL('https://enrichreader.com/guia/frankenstein/pessoa/henry-clerval?l=1&c=9'));
  assert.match(laterDossier, /dossier-hero-art/);
  assert.match(laterDossier, /clerval\.webp/);
  assert.match(laterDossier, /Arte: @ilustrador-clerval/);
  assert.match(laterDossier, /class="ficha-pills"/);
  assert.doesNotMatch(laterDossier, /<dl class="ficha"/);
});

test('v2 Wiki Home, Dossier without art, and U8 private footer render expected structures', () => {
  const wikiHTML = renderGuide(baseGuide, new URL('https://enrichreader.com/guia/frankenstein?l=1&c=9'));
  assert.match(wikiHTML, /class="wiki-banner"/);
  assert.match(wikiHTML, /class="wiki-scope-bar"/);
  assert.match(wikiHTML, /class="wiki-chapters-grid"/);
  assert.match(wikiHTML, /class="hub-card"/);

  const dossierHTML = renderGuide(baseGuide, new URL('https://enrichreader.com/guia/frankenstein/pessoa/r-walton?l=1&c=5'));
  assert.match(dossierHTML, /class="dossier-hero"/);
  assert.match(dossierHTML, /class="entity-visual entity-crest entity-visual-hero"/);
  assert.match(dossierHTML, /class="ficha-pills"/);
  assert.doesNotMatch(dossierHTML, /<dl class="ficha"/);

  const privateGuide = structuredClone(baseGuide);
  privateGuide.state = 'private';
  privateGuide.presentation.tour = { entity: 'r-walton', start: { l: 1, c: '3' }, forward: { l: 1, c: '5' } };
  privateGuide.presentation.entity_art = {
    'r-walton': { url: '/guia-assets/frankenstein/walton.webp', credit: '@art' },
  };
  const token = 'd'.repeat(32);
  const privateHTML = renderGuide(privateGuide, new URL(`https://enrichreader.com/guia/frankenstein?k=${token}&l=1&c=5`));
  assert.match(privateHTML, /Tem artes oficiais dos personagens ou mapa\? Posso incluir com crédito ao ilustrador\./);
  assert.match(privateHTML, new RegExp(`/guia-assets/frankenstein/walton\\.webp\\?k=${token}`));
});

test('monogramOf builds crisp initials without leading articles', () => {
  assert.equal(monogramOf('Victor Frankenstein'), 'VF');
  assert.equal(monogramOf('The traveller'), 'T');
  assert.equal(monogramOf('R. Walton'), 'RW');
  assert.equal(monogramOf('João Romão'), 'JR');
  assert.equal(monogramOf('Rita Baiana'), 'RB');
});

test('server serves motion.js within performance budget and gates private guia-assets', async () => {
  const motionPath = fileURLToPath(new URL('../../static/web-guide/motion.js', import.meta.url));
  const { size } = await stat(motionPath);
  assert.ok(size < 10 * 1024, `motion.js should be lightweight (got ${size} bytes)`);

  const privateGuide = structuredClone(baseGuide);
  privateGuide.state = 'private';
  privateGuide.presentation.tour = { entity: 'r-walton', start: { l: 1, c: '3' }, forward: { l: 1, c: '5' } };
  privateGuide.presentation.visual = {
    archetype: 'literary-noir',
    cover_url: '/guia-assets/frankenstein/cover.webp',
  };
  const live = 'e'.repeat(32);
  const server = createGuideServer({ guide: privateGuide, access: { live_hashes: [tokenHash(live)] } });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const motionRes = await fetch(`${base}/web-guide/motion.js`);
    assert.equal(motionRes.status, 200);
    assert.match(motionRes.headers.get('content-type'), /javascript/);
    // Private guia-assets must deny unauthenticated requests with 404.
    const unauth = await fetch(`${base}/guia-assets/frankenstein/cover.webp`);
    assert.equal(unauth.status, 404);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});

test('O Cortiço reference guide loads from catalog, enforces spoiler cuts and preserves native PT-BR prose', async () => {
  const guides = await loadCatalog();
  const cortico = guides.find(g => g.series === 'o-cortico');
  assert.ok(cortico, 'o-cortico should be registered in catalog.json');
  assert.equal(cortico.text_language, 'pt-BR');

  const home = renderGuide(cortico, new URL('https://enrichreader.com/guia/o-cortico'));
  assert.match(home, /data-archetype="literary-noir"/);
  assert.match(home, /Nicola Antonio Facchinetti/);
  assert.match(home, /class="wiki-banner"/);
  assert.match(home, /class="wiki-scope-bar"/);
  assert.match(home, /lido até o cap\. 3/);
  assert.match(home, /João Romão/);
  assert.match(home, /Bertoleza/);
  assert.match(home, /Rita Baiana/);
  assert.match(home, /Firmo/);
  // Opening-arc default (Cap. 1-3) strictly hides later characters and future deaths.
  assert.doesNotMatch(home, /Jerônimo|Morto/);

  // Firmo dies at Cap. 15 -> still Vivo at c=15 (finished Cap. 14), Morto at c=16 (finished Cap. 15).
  const firmoBefore = renderGuide(cortico, new URL('https://enrichreader.com/guia/o-cortico/pessoa/firmo?l=1&c=15'));
  assert.match(firmoBefore, /Vivo/);
  assert.doesNotMatch(firmoBefore, /Morto/);
  assert.match(firmoBefore, /lang="pt-BR" data-i18n-ignore/);

  const firmoAfter = renderGuide(cortico, new URL('https://enrichreader.com/guia/o-cortico/pessoa/firmo?l=1&c=16'));
  assert.match(firmoAfter, /Morto/);
  assert.match(firmoAfter, /mudou no cap\. 15/);

  // HTTP verification: shelf, guide gate, panoramic backdrop asset, and Firmo dossier all return 200.
  const server = createGuideServer({ guides });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const shelf = await fetch(`${base}/guia`);
    assert.equal(shelf.status, 200);
    const shelfHTML = await shelf.text();
    assert.match(shelfHTML, /O Cortiço/);
    assert.match(shelfHTML, /Frankenstein/);

    const banner = await fetch(`${base}/guia-assets/o-cortico/banner.webp`);
    assert.equal(banner.status, 200);
    assert.equal(banner.headers.get('content-type'), 'image/webp');

    const gateRes = await fetch(`${base}/guia/o-cortico`);
    assert.equal(gateRes.status, 200);
    const firmoRes = await fetch(`${base}/guia/o-cortico/pessoa/firmo?l=1&c=16`);
    assert.equal(firmoRes.status, 200);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});

test('O Conde de Monte Cristo (EN -> PT-BR translated skin) enforces spoiler cuts across 117 chapters', async () => {
  const guides = await loadCatalog();
  const mc = guides.find(g => g.series === 'o-conde-de-monte-cristo');
  assert.ok(mc, 'o-conde-de-monte-cristo should be registered in catalog.json');
  assert.equal(mc.text_language, 'pt-BR');
  assert.equal(mc.books[0].items.length, 117);

  // Clean Wiki Home defaults to Cap. 1-5 (c=6): shows Marseille cast, hides Château d'If & later aliases.
  const home = renderGuide(mc, new URL('https://enrichreader.com/guia/o-conde-de-monte-cristo'));
  assert.match(home, /data-archetype="literary-noir"/);
  assert.match(home, /Claude-Joseph Vernet/);
  assert.match(home, /lido até o cap\. 5/);
  assert.match(home, /Edmond Dantès/);
  assert.match(home, /Danglars/);
  assert.match(home, /Mercédès/);
  assert.doesNotMatch(home, /Abbé Faria|Count of Monte Cristo|Abbé Busoni|Lord Wilmore/);

  // Abbé Faria debuts in Cap. 14 (alive) and dies in Cap. 19 (dead at c=20).
  const fariaEarly = renderGuide(mc, new URL('https://enrichreader.com/guia/o-conde-de-monte-cristo/pessoa/abbe-faria?l=1&c=10'));
  assert.match(fariaEarly, /Aparece mais à frente/);
  const fariaAlive = renderGuide(mc, new URL('https://enrichreader.com/guia/o-conde-de-monte-cristo/pessoa/abbe-faria?l=1&c=16'));
  assert.match(fariaAlive, /Vivo/);
  assert.doesNotMatch(fariaAlive, /Morto/);
  const fariaDead = renderGuide(mc, new URL('https://enrichreader.com/guia/o-conde-de-monte-cristo/pessoa/abbe-faria?l=1&c=20'));
  assert.match(fariaDead, /Morto/);
  assert.match(fariaDead, /mudou no cap\. 19/);

  const server = createGuideServer({ guides });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await fetch(`${base}/guia/o-conde-de-monte-cristo`)).status, 200);
    const banner = await fetch(`${base}/guia-assets/o-conde-de-monte-cristo/banner.webp`);
    assert.equal(banner.status, 200);
    assert.equal(banner.headers.get('content-type'), 'image/webp');
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});

test('Drácula (grimdark-embers, PT-BR) and bilingual Frankenstein PT-BR enforce spoiler cuts and render cleanly', async () => {
  const guides = await loadCatalog();
  const dracula = guides.find(g => g.series === 'dracula');
  assert.ok(dracula, 'dracula should be registered in catalog.json');
  assert.equal(dracula.text_language, 'pt-BR');

  const home = renderGuide(dracula, new URL('https://enrichreader.com/guia/dracula'));
  assert.match(home, /data-archetype="grimdark-embers"/);
  assert.match(home, /Caspar David Friedrich/);
  assert.match(home, /lido até o cap\. 4/);
  assert.match(home, /Count Dracula/);
  assert.match(home, /Jonathan Harker/);
  assert.doesNotMatch(home, /Lucy Westenra|Abraham Van Helsing|Renfield|Morto-vivo/);

  // Lucy dies in Cap. 12 -> Vivo at c=12, Morto at c=13.
  const lucyBefore = renderGuide(dracula, new URL('https://enrichreader.com/guia/dracula/pessoa/lucy-westenra?l=1&c=12'));
  assert.match(lucyBefore, /Vivo/);
  assert.doesNotMatch(lucyBefore, /Morto/);
  const lucyAfter = renderGuide(dracula, new URL('https://enrichreader.com/guia/dracula/pessoa/lucy-westenra?l=1&c=13'));
  assert.match(lucyAfter, /Morto/);
  assert.match(lucyAfter, /mudou no cap\. 12/);

  // Dracula revealed undead in Cap. 17 -> Morto-vivo at c=18.
  const draculaUndead = renderGuide(dracula, new URL('https://enrichreader.com/guia/dracula/pessoa/count-dracula?l=1&c=18'));
  assert.match(draculaUndead, /Morto-vivo/);

  // Bilingual Frankenstein: EN default stays English, ?lang=pt-BR serves translated PT-BR prose.
  const server = createGuideServer({ guides });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await fetch(`${base}/guia/dracula`)).status, 200);
    assert.equal((await fetch(`${base}/guia-assets/dracula/banner.webp`)).status, 200);
    const frankEN = await (await fetch(`${base}/guia/frankenstein`)).text();
    assert.match(frankEN, /data-bilingual="true"/);
    assert.match(frankEN, /An unknown traveller|Captain\./);
    const frankPT = await (await fetch(`${base}/guia/frankenstein?lang=pt-BR`)).text();
    assert.match(frankPT, /data-bilingual="true"/);
    assert.match(frankPT, /lang="pt-BR" data-i18n-ignore/);
    assert.match(frankPT, /irmã de Walton|capitão Walton/);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});

test('ETHOS (private U8 preview, litrpg-arcane) stays unlisted, token-gated, and enforces Durak spoiler cuts', async () => {
  const guides = await loadCatalog();
  const ethos = guides.find(g => g.series === 'ethos');
  assert.ok(ethos, 'ethos should be registered in catalog.json');
  assert.equal(ethos.state, 'private');
  assert.equal(ethos.ownership, 'own');
  assert.equal(ethos.presentation.visual.archetype, 'litrpg-arcane');
  assert.equal(ethos.books[0].items[0].label, 'Prólogo');
  assert.equal(ethos.books[0].items[1].label, 'Cap. 1');

  const token = 'e'.repeat(32);
  const server = createGuideServer({ guide: ethos, guides, access: { live_hashes: [tokenHash(token)] } });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    // 1. Strictly excluded from public shelf and sitemap.
    const shelf = await (await fetch(`${base}/guia`)).text();
    assert.doesNotMatch(shelf, /ETHOS|Vitor Custódio|\/guia\/ethos/);
    const sitemap = await (await fetch(`${base}/guia/sitemap.xml`)).text();
    assert.doesNotMatch(sitemap, /\/guia\/ethos/);

    // 2. Unauthenticated requests return 404 with zero disclosure.
    const unauth = await fetch(`${base}/guia/ethos`);
    assert.equal(unauth.status, 404);
    assert.doesNotMatch(await unauth.text(), /ETHOS|Vitor Custódio|Durak/);

    // 3. Authenticated preview renders litrpg-arcane, U8 tour card, and preserves ?k= on links & cover.
    const auth = await fetch(`${base}/guia/ethos?k=${token}&lang=pt-BR`);
    assert.equal(auth.status, 200);
    assert.match(auth.headers.get('x-robots-tag') ?? '', /noindex/);
    const html = await auth.text();
    assert.match(html, /data-archetype="litrpg-arcane"/);
    assert.match(html, /Li ETHOS na Quatim/);
    assert.match(html, /Preview for Vitor Custódio/);
    assert.match(html, /Ethos/);
    assert.match(html, /Leo/);
    assert.doesNotMatch(html, /Durak|Aurélion|Kael|Valerius/);
    for (const link of html.matchAll(/href="(\/guia\/ethos[^"#]*)"/g)) {
      assert.ok(link[1].includes(`k=${token}`), `Missing ?k= on ${link[1]}`);
    }

    // 4. Durak spoiler cut: blacksmith before Cap. 17 (ord 20), Seven Heroes reveal only after.
    const durakEarly = await (await fetch(`${base}/guia/ethos/pessoa/durak?k=${token}&l=1&c=10&lang=pt-BR`)).text();
    assert.match(durakEarly, /Dvergar/);
    assert.match(durakEarly, /ferreiro/);
    assert.doesNotMatch(durakEarly, /um dos Sete Heróis|o Digno|Herói Durak/);

    const durakAfterReveal = await (await fetch(`${base}/guia/ethos/pessoa/durak?k=${token}&l=1&c=21&lang=pt-BR`)).text();
    assert.match(durakAfterReveal, /Herói Durak/);
    assert.match(durakAfterReveal, /um dos Sete Heróis/);
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
