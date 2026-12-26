const fonts = {
  playfair: "'Playfair Display', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  cinzel: "'Cinzel', 'Times New Roman', serif",
  oswald: "'Oswald', 'Arial Narrow', sans-serif",
};

export const ARCHETYPES = {
  'literary-noir': {
    hue: 42,
    scheme: 'noite',
    title_font: 'playfair',
    body_font: "'Spectral', 'Libre Baskerville', Georgia, serif",
    ui_font: 'Inter, system-ui, sans-serif',
    meta_font: 'Inter, system-ui, sans-serif',
    motion: 'dust',
  },
  'litrpg-arcane': {
    hue: 248,
    scheme: 'noite',
    title_font: 'oswald',
    body_font: "'Manrope', Inter, system-ui, sans-serif",
    ui_font: "'Manrope', Inter, system-ui, sans-serif",
    meta_font: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
    motion: 'arcane',
  },
  'grimdark-embers': {
    hue: 30,
    scheme: 'noite',
    title_font: 'cinzel',
    body_font: "'Spectral', 'Libre Baskerville', Georgia, serif",
    ui_font: 'Inter, system-ui, sans-serif',
    meta_font: "'Cinzel', Georgia, serif",
    motion: 'embers',
  },
  'high-fantasy-chronicle': {
    hue: 78,
    scheme: 'noite',
    title_font: 'cinzel',
    body_font: "'Spectral', 'Libre Baskerville', Georgia, serif",
    ui_font: 'Inter, system-ui, sans-serif',
    meta_font: "'Bona Nova', Georgia, serif",
    motion: 'motes',
  },
  'romantasy-editorial': {
    hue: 342,
    scheme: 'noite',
    title_font: 'cormorant',
    body_font: "'Spectral', 'Libre Baskerville', Georgia, serif",
    ui_font: "'Manrope', Inter, system-ui, sans-serif",
    meta_font: "'Cormorant Garamond', Georgia, serif",
    motion: 'shimmer',
  },
};

export const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

function hexToOklch(hex) {
  const digits = hex.slice(1);
  const full = digits.length === 3 ? digits.split('').map(c => c + c).join('') : digits;
  const toLinear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const r = toLinear(parseInt(full.slice(0, 2), 16) / 255);
  const g = toLinear(parseInt(full.slice(2, 4), 16) / 255);
  const b = toLinear(parseInt(full.slice(4, 6), 16) / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  const C = Math.hypot(A, B);
  const H = C < 1e-4 ? 265 : ((Math.atan2(B, A) * 180 / Math.PI) + 360) % 360;
  return [L, C, H];
}

// OKLCH → linear sRGB, clipped to the display gamut, for WCAG 2 contrast.
function luminance([l, c, h]) {
  const angle = h * Math.PI / 180;
  const a = c * Math.cos(angle), b = c * Math.sin(angle);
  const x = (l + .3963377774 * a + .2158037573 * b) ** 3;
  const y = (l - .1055613458 * a - .0638541728 * b) ** 3;
  const z = (l - .0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * x - 3.3077115913 * y + .2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - .3413193965 * z,
    -.0041960863 * x - .7034186147 * y + 1.707614701 * z];
  return rgb.map(v => Math.max(0, Math.min(1, v))).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
}
export function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((a, b) => b - a);
  return (values[0] + .05) / (values[1] + .05);
}

export function guideLook(config = {}) {
  const hasArchetype = config.archetype !== undefined && config.archetype !== null;
  if (hasArchetype && !Object.hasOwn(ARCHETYPES, config.archetype)) {
    throw new Error('Invalid guide look');
  }
  const archetype = hasArchetype ? config.archetype : 'literary-noir';
  const preset = ARCHETYPES[archetype];
  const hasAccent = config.accent_override !== undefined && config.accent_override !== null;
  if (hasAccent && (typeof config.accent_override !== 'string' || !HEX_COLOR.test(config.accent_override))) {
    throw new Error('Invalid guide look');
  }
  const accentOklch = hasAccent ? hexToOklch(config.accent_override) : null;
  const hue = accentOklch ? Math.round(accentOklch[2]) % 360 : config.hue !== undefined ? config.hue : hasArchetype ? preset.hue : 265;
  const scheme = config.scheme ?? (hasArchetype ? preset.scheme : 'noite');
  const title_font = config.title_font ?? (hasArchetype ? preset.title_font : 'playfair');
  if (!Number.isInteger(hue) || hue < 0 || hue > 359 || !['noite', 'papel'].includes(scheme) || !Object.hasOwn(fonts, title_font)) {
    throw new Error('Invalid guide look');
  }
  const dark = scheme === 'noite';
  function palette(h) {
    const color = (l, c) => [l, c, h];
    const colors = {
      'surface-base': color(dark ? .10 : .96, .01),
      'surface-elevated': color(dark ? .14 : .99, dark ? .02 : .005),
      'surface-sunken': color(dark ? .07 : .92, dark ? .01 : .012),
      'surface-divider': color(dark ? .20 : .86, dark ? .02 : .015),
      'surface-hover': color(dark ? .14 : .93, dark ? .02 : .012),
      'text-primary': color(dark ? .95 : .22, dark ? .01 : .02),
      'text-secondary': color(dark ? .75 : .38, .02),
      'text-muted': color(dark ? .60 : .50, .02),
      'text-on-sapphire': color(dark ? .98 : .99, dark ? .01 : .005),
      'brand-primary': color(dark ? .55 : .48, .12),
      'brand-hover': color(dark ? .62 : .42, .12),
      'brand-accent': color(dark ? .78 : .42, dark ? .10 : .11),
    };
    for (let step = 0; step <= 4; step++) {
      const fillPasses = contrast(colors['text-on-sapphire'], colors['brand-primary']) >= 4.5;
      const uiPasses = contrast(colors['brand-primary'], colors['surface-base']) >= 3;
      const accentPasses = ['surface-base', 'surface-elevated'].every(surface => contrast(colors['brand-accent'], colors[surface]) >= 4.5);
      if (fillPasses && uiPasses && accentPasses) return colors;
      if (step === 4) return null;
      if (!fillPasses) colors['brand-primary'][0] -= .02;
      else if (!uiPasses) colors['brand-primary'][0] += .02;
      if (!accentPasses) colors['brand-accent'][0] += dark ? .02 : -.02;
    }
  }
  const colors = palette(hue) ?? palette(265);
  if (!colors) throw new Error('Guide palette does not meet contrast requirements');
  const css = Object.entries(colors).map(([token, [l, c, h]]) => `--color-${token}:oklch(${(l * 100).toFixed(2)}% ${c} ${h})`).join(';');
  const glow = hasAccent ? config.accent_override : `oklch(${(colors['brand-accent'][0] * 100).toFixed(2)}% ${Math.max(colors['brand-accent'][1], .14)} ${colors['brand-accent'][2]})`;
  return {
    scheme, archetype, motion: preset.motion, colors,
    style: `color-scheme:${dark ? 'dark' : 'light'};${css};--color-accent-glow:${glow};--guide-hue:${colors['brand-accent'][2]};--font-guide-title:${fonts[title_font]};--font-reading:${preset.body_font};--font-interface:${preset.ui_font};--font-meta:${preset.meta_font}`,
  };
}
