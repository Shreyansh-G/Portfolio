/**
 * Embers rising off the lanterns. A few dozen soft sprites, no more: the
 * painting is the subject and this is only the air in it. They drift away from
 * the cursor, and `gust()` throws them sideways when the blade passes.
 */
interface Ember { x: number; y: number; depth: number; vx: number; sway: number; hue: number }

const HUES = ['255,184,101', '255,122,77', '255,217,168'];

export function initEmbers(canvas: HTMLCanvasElement, hero: HTMLElement): { gust: () => void } {
  const ctx = canvas.getContext('2d');
  const none = { gust: () => {} };
  if (!ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return none;

  const sprites = HUES.map((rgb) => {
    const s = document.createElement('canvas');
    s.width = s.height = 48;
    const c = s.getContext('2d')!;
    const g = c.createRadialGradient(24, 24, 0, 24, 24, 24);
    g.addColorStop(0, 'rgba(255,250,238,1)');
    g.addColorStop(0.14, `rgba(${rgb},.95)`);
    g.addColorStop(0.4, `rgba(${rgb},.22)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g;
    c.fillRect(0, 0, 48, 48);
    return s;
  });

  let w = 0;
  let h = 0;
  let embers: Ember[] = [];
  const pointer = { x: -999, y: -999 };

  const born = (anywhere: boolean): Ember => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 20,
    depth: 0.35 + Math.random() ** 2 * 0.65,
    vx: 0,
    sway: Math.random() * Math.PI * 2,
    hue: Math.floor(Math.random() * HUES.length),
  });

  function size(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(46, Math.max(14, Math.round((w * h) / 30000)));
    embers = Array.from({ length: count }, () => born(true));
  }

  let raf = 0;
  let last = 0;
  function frame(now: number): void {
    const dt = Math.min(now - last, 50) / 16.7;
    last = now;
    const c = ctx!;
    c.clearRect(0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    embers.forEach((e, i) => {
      const dx = e.x - pointer.x;
      const dy = e.y - pointer.y;
      const near = dx * dx + dy * dy;
      if (near < 16000) e.vx += (Math.sign(dx) || 1) * (1 - near / 16000) * 0.22 * dt;
      e.vx *= 0.955 ** dt;
      e.x += (e.vx + Math.sin(now / 1700 + e.sway) * 0.28) * dt;
      e.y -= (0.22 + e.depth * 0.62) * dt;
      if (e.y < -24 || e.x < -60 || e.x > w + 60) { embers[i] = born(false); return; }
      const size = 7 + e.depth * 22;
      c.globalAlpha = (0.35 + e.depth * 0.6) * (0.72 + 0.28 * Math.sin(now / 420 + e.sway * 5)) * Math.min(1, e.y / 160);
      c.drawImage(sprites[e.hue]!, e.x - size / 2, e.y - size / 2, size, size);
    });
    raf = requestAnimationFrame(frame);
  }

  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });

  let onScreen = false;
  const sync = () => {
    if (onScreen && !document.hidden) {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    } else { cancelAnimationFrame(raf); raf = 0; }
  };
  size();
  let wait = 0;
  new ResizeObserver(() => { window.clearTimeout(wait); wait = window.setTimeout(size, 150); }).observe(hero);
  new IntersectionObserver(([e]) => { onScreen = e!.isIntersecting; sync(); }).observe(hero);
  document.addEventListener('visibilitychange', sync);

  return { gust: () => embers.forEach((e) => { e.vx += 14 + e.depth * 22; }) };
}
