// Lightweight ambient atmosphere and spoiler-slider reveal motion (< 4 KB, 60 fps).
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

const presets = {
  'literary-noir': { count: 22, color: [244, 224, 186], minR: 0.7, maxR: 1.9, vx: 0.14, vy: -0.09, alpha: 0.34, shape: 'dot' },
  'litrpg-arcane': { count: 26, color: [152, 198, 255], minR: 1.0, maxR: 2.4, vx: 0.05, vy: -0.22, alpha: 0.44, shape: 'diamond' },
  'grimdark-embers': { count: 28, color: [255, 138, 66], minR: 0.9, maxR: 2.3, vx: 0.12, vy: -0.34, alpha: 0.52, shape: 'ember' },
  'high-fantasy-chronicle': { count: 24, color: [248, 212, 128], minR: 0.8, maxR: 2.1, vx: 0.06, vy: -0.14, alpha: 0.40, shape: 'dot' },
  'romantasy-editorial': { count: 24, color: [246, 206, 224], minR: 0.8, maxR: 2.0, vx: 0.08, vy: -0.11, alpha: 0.38, shape: 'dot' },
};

let stopAtmosphere = null;

export function disposeAtmosphere() {
  stopAtmosphere?.();
  stopAtmosphere = null;
}

export function initAtmosphere() {
  disposeAtmosphere();
  if (reducedMotion()) return;
  const canvas = document.querySelector('canvas[data-atmosphere]');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const archetype = document.documentElement.dataset.archetype || 'literary-noir';
  const scheme = document.documentElement.dataset.scheme || 'noite';
  const preset = presets[archetype] ?? presets['literary-noir'];
  const baseColor = scheme === 'papel' && archetype === 'literary-noir' ? [138, 102, 54] : preset.color;

  let width = 0, height = 0, dpr = 1, raf = 0, visible = true, running = false;
  const particles = Array.from({ length: preset.count }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: preset.minR + Math.random() * (preset.maxR - preset.minR),
    speed: 0.65 + Math.random() * 0.7,
    phase: (i / preset.count) * Math.PI * 2 + Math.random() * 2,
    opacity: 0.35 + Math.random() * 0.65,
  }));

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.round(rect.width);
    height = Math.round(rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let lastTime = 0;
  function frame(now) {
    if (!running) return;
    const dt = lastTime ? Math.min((now - lastTime) / 16.667, 2.5) : 1;
    lastTime = now;
    if (width && height) {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      for (const p of particles) {
        p.x += ((preset.vx * p.speed + Math.sin(t * 0.8 + p.phase) * 0.08) * dt) / width;
        p.y += (preset.vy * p.speed * dt) / height;
        if (p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
        if (p.x > 1.04) p.x = -0.04;
        if (p.x < -0.04) p.x = 1.04;
        const px = p.x * width, py = p.y * height;
        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.6 + p.phase);
        const alpha = preset.alpha * p.opacity * twinkle;
        ctx.fillStyle = `rgba(${baseColor[0]},${baseColor[1]},${baseColor[2]},${alpha.toFixed(3)})`;
        if (preset.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(px, py - p.r * 1.4);
          ctx.lineTo(px + p.r, py);
          ctx.lineTo(px, py + p.r * 1.4);
          ctx.lineTo(px - p.r, py);
          ctx.closePath();
          ctx.fill();
        } else if (preset.shape === 'ember') {
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255,214,142,${(alpha * 0.55).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.r * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || !visible || document.hidden) return;
    running = true;
    lastTime = 0;
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  const onVisibility = () => (document.hidden ? pause() : start());
  const onResize = () => resize();
  let observer = null;
  if (typeof IntersectionObserver === 'function') {
    observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      visible ? start() : pause();
    }, { threshold: 0.05 });
    observer.observe(canvas);
  }
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('resize', onResize, { passive: true });
  resize();
  start();

  stopAtmosphere = () => {
    pause();
    observer?.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('resize', onResize);
  };
}

/** Signature spoiler-slider reveal: staggered entrance forward, clean dissolve backward. */
export function triggerReveal(direction) {
  if (reducedMotion() || !direction || direction === 'none') return;
  const main = document.querySelector('#content');
  if (!main) return;
  if (direction === 'forward') {
    main.classList.add('reveal-forward');
    const items = [...main.querySelectorAll('[data-reveal-item]')].filter(node => !node.hidden).slice(0, 14);
    items.forEach((node, index) => {
      node.style.setProperty('--stagger', String(index));
      node.classList.add('reveal-enter');
    });
    main.querySelectorAll('.source-loud').forEach(badge => badge.classList.add('pulse-new'));
  } else if (direction === 'back') {
    main.classList.add('reveal-back');
  }
}
