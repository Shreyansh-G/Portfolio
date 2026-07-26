/**
 * Page-wide orbital field.
 *
 * The hero carries the full false-colour scene; below it the same sky
 * continues at low opacity so the palette reads as one continuous surface
 * rather than a themed banner sitting on a flat page.
 *
 * Deliberately quieter than the hero: no sun, no ridges, no bloom — just
 * drifting specks and the occasional satellite pass, so body copy stays
 * legible over it.
 */

interface Speck {
  x: number;
  y: number;
  r: number;
  a: number;
  tw: number;
}

interface Pass {
  x: number;
  y: number;
  sp: number;
  len: number;
  col: string;
}

const PASS_COLS = ['#E63A6D', '#FF7A4D', '#FFB865'];

export function initOrbitalField(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  let t = 0;
  let specks: Speck[] = [];
  let passes: Pass[] = [];
  let raf = 0;

  function build(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Density scales with area so a wide monitor is not sparse.
    const count = Math.round((w * h) / 14000);
    specks = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.4 + Math.random() * 1.1,
      a: 0.12 + Math.random() * 0.4,
      tw: Math.random() * Math.PI * 2,
    }));

    passes = Array.from({ length: 3 }, (_, i) => ({
      x: -Math.random() * w,
      y: h * (0.15 + i * 0.3),
      sp: 0.28 + i * 0.12,
      len: 120 + i * 60,
      col: PASS_COLS[i % 3]!,
    }));
  }

  function frame(): void {
    t++;
    const c = ctx!;
    c.clearRect(0, 0, w, h);

    for (const s of specks) {
      // Slow twinkle keeps it alive without drawing the eye.
      const tw = 0.72 + Math.sin(t * 0.008 + s.tw) * 0.28;
      c.globalAlpha = s.a * tw;
      c.fillStyle = '#FFD9A8';
      c.beginPath();
      c.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      c.fill();
    }

    for (const p of passes) {
      p.x += p.sp;
      if (p.x > w + p.len) {
        p.x = -p.len;
        p.y = Math.random() * h;
      }
      const g = c.createLinearGradient(p.x - p.len, 0, p.x, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, p.col);
      c.globalAlpha = 0.22;
      c.strokeStyle = g;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(p.x - p.len, p.y);
      c.lineTo(p.x, p.y);
      c.stroke();

      c.globalAlpha = 0.5;
      c.fillStyle = p.col;
      c.fillRect(p.x - 1, p.y - 1, 2, 2);
    }
    c.globalAlpha = 1;

    raf = requestAnimationFrame(frame);
  }

  build();

  if (reduced) {
    // One static frame: the texture is part of the design, the motion is not.
    const c = ctx!;
    for (const s of specks) {
      c.globalAlpha = s.a;
      c.fillStyle = '#FFD9A8';
      c.beginPath();
      c.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    return () => {};
  }

  frame();

  const onVis = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf) frame();
  };
  document.addEventListener('visibilitychange', onVis);

  let rt: number;
  const onResize = () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(build, 200);
  };
  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    raf = 0;
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('resize', onResize);
  };
}
