/**
 * Hero background: false-colour sky, orbital pass, parallax ridges, embers.
 *
 * Replaces the old full-page three.js particle field. Everything here is 2D
 * canvas — roughly 5KB against ~116KB gzipped for three.js — and it pauses
 * whenever the hero is offscreen or the tab is hidden.
 */

interface Sat {
  x: number;
  y: number;
  sp: number;
  sz: number;
  col: string;
}

interface Ridge {
  pts: { x: number; y: number }[];
  sp: number;
  y: number;
  fill: string;
}

interface Ember {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  a: number;
}

const RIDGE_FILLS = ['#A82B55', '#7E1E42', '#571533', '#331025'];
const SAT_COLS = ['#E63A6D', '#FF7A4D', '#FFF6E6'];

export function initHeroScene(host: HTMLElement, canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  let t = 0;
  let sats: Sat[] = [];
  let ridges: Ridge[] = [];
  let embers: Ember[] = [];
  let raf = 0;

  function resetSats(): void {
    sats = Array.from({ length: 7 }, (_, i) => ({
      y: h * (0.07 + i * 0.05),
      sp: 1.6 + i * 0.5,
      x: -w * (0.1 + Math.random() * 1.1),
      sz: 1.6 + (i % 3) * 0.8,
      col: SAT_COLS[i % 3]!,
    }));
  }

  function build(): void {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    ridges = [];
    for (let l = 0; l < 4; l++) {
      const pts: { x: number; y: number }[] = [];
      const n = 30;
      const baseY = h * (0.62 + l * 0.1);
      const amp = 32 - l * 6;
      for (let i = 0; i <= n; i++) {
        pts.push({
          x: (i / n) * w * 1.6,
          y: baseY + Math.sin(i * 0.62 + l * 2.3) * amp + Math.sin(i * 1.7 + l * 1.1) * amp * 0.38,
        });
      }
      ridges.push({ pts, sp: 0.05 + l * 0.045, y: baseY, fill: RIDGE_FILLS[l]! });
    }

    embers = Array.from({ length: 44 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 1.7,
      vy: -(0.08 + Math.random() * 0.24),
      vx: 0.04 + Math.random() * 0.15,
      a: 0.18 + Math.random() * 0.5,
    }));

    resetSats();
  }

  function frame(): void {
    if (!reduced) t++;
    // Positioned behind the character on the right. It previously sat at
    // 28% width, directly under the headline, which destroyed legibility.
    const sx = w * 0.74;
    const sy = h * 0.38;
    const c = ctx!;

    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#2A1024');
    sky.addColorStop(0.34, '#5E1A38');
    sky.addColorStop(0.6, '#A62D52');
    sky.addColorStop(1, '#16101B');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // volumetric shafts
    c.save();
    c.translate(sx, sy);
    c.rotate(t * 0.00032);
    for (let i = 0; i < 11; i++) {
      c.rotate((Math.PI * 2) / 11);
      const g = c.createLinearGradient(0, 0, h * 1.1, 0);
      g.addColorStop(0, 'rgba(255,184,101,.07)');
      g.addColorStop(1, 'rgba(242,166,90,0)');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(h * 1.1, -h * 0.05);
      c.lineTo(h * 1.1, h * 0.05);
      c.closePath();
      c.fill();
    }
    c.restore();

    const bloom = c.createRadialGradient(sx, sy, 0, sx, sy, h * 0.5);
    bloom.addColorStop(0, 'rgba(255,184,101,.5)');
    bloom.addColorStop(0.22, 'rgba(255,122,77,.26)');
    bloom.addColorStop(0.55, 'rgba(230,58,109,.14)');
    bloom.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = bloom;
    c.fillRect(0, 0, w, h);

    const dr = Math.min(w, h) * 0.085;
    const disc = c.createRadialGradient(sx, sy, dr * 0.2, sx, sy, dr);
    disc.addColorStop(0, '#FFF3DC');
    disc.addColorStop(0.62, '#FFB865');
    disc.addColorStop(1, 'rgba(255,122,77,.18)');
    c.fillStyle = disc;
    c.beginPath();
    c.arc(sx, sy, dr, 0, Math.PI * 2);
    c.fill();

    // orbital pass
    for (const s of sats) {
      if (!reduced) s.x += s.sp;
      if (s.x > w + 260) {
        s.x = -260;
        s.y = h * (0.06 + Math.random() * 0.42);
      }

      c.strokeStyle = s.col;
      c.globalAlpha = 0.2;
      c.lineWidth = s.sz * 2.4;
      c.beginPath();
      c.moveTo(s.x - 230, s.y);
      c.lineTo(s.x, s.y);
      c.stroke();
      c.globalAlpha = 1;

      c.fillStyle = s.col;
      c.fillRect(s.x - s.sz, s.y - s.sz, s.sz * 2, s.sz * 2);
      c.globalAlpha = 0.8;
      c.fillRect(s.x - s.sz * 3.6, s.y - 0.6, s.sz * 2, 1.3);
      c.fillRect(s.x + s.sz * 1.6, s.y - 0.6, s.sz * 2, 1.3);
      c.globalAlpha = 1;
    }

    // ridges, far to near
    for (let k = ridges.length - 1; k >= 0; k--) {
      const rd = ridges[k]!;
      const off = -((t * rd.sp) % (w * 0.6));
      c.fillStyle = rd.fill;
      c.beginPath();
      c.moveTo(off, h);
      for (const p of rd.pts) c.lineTo(off + p.x, p.y);
      c.lineTo(off + rd.pts[rd.pts.length - 1]!.x, h);
      c.closePath();
      c.fill();

      const hz = c.createLinearGradient(0, rd.y - 52, 0, rd.y + 10);
      hz.addColorStop(0, 'rgba(230,58,109,0)');
      hz.addColorStop(1, 'rgba(230,58,109,.28)');
      c.fillStyle = hz;
      c.fillRect(0, rd.y - 52, w, 62);
    }

    for (const em of embers) {
      if (!reduced) {
        em.y += em.vy;
        em.x += em.vx;
      }
      if (em.y < -8) {
        em.y = h + 8;
        em.x = Math.random() * w;
      }
      if (em.x > w + 8) em.x = -8;
      c.globalAlpha = em.a;
      c.fillStyle = '#FFB865';
      c.beginPath();
      c.arc(em.x, em.y, em.r, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;

    // Left-side scrim, painted last so the sun, ridges and embers are all
    // knocked back under the copy column. The headline must never compete
    // with the artwork for contrast.
    const scrim = c.createLinearGradient(0, 0, w * 0.8, 0);
    scrim.addColorStop(0, 'rgba(20,14,24,.90)');
    scrim.addColorStop(0.42, 'rgba(20,14,24,.66)');
    scrim.addColorStop(1, 'rgba(20,14,24,0)');
    c.fillStyle = scrim;
    c.fillRect(0, 0, w, h);

    // Floor gradient keeps the section edge from cutting hard.
    const floor = c.createLinearGradient(0, h * 0.82, 0, h);
    floor.addColorStop(0, 'rgba(20,14,24,0)');
    floor.addColorStop(1, 'rgba(20,14,24,.95)');
    c.fillStyle = floor;
    c.fillRect(0, h * 0.82, w, h * 0.18);

    if (!reduced) raf = requestAnimationFrame(frame);
  }

  function start(): void {
    if (!raf) frame();
  }
  function stop(): void {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  build();
  frame();

  const io = new IntersectionObserver(
    ([entry]) => (entry?.isIntersecting && !document.hidden ? start() : stop()),
    { threshold: 0 },
  );
  io.observe(host);

  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVis);

  let rt: number;
  const onResize = () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(build, 160);
  };
  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    stop();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('resize', onResize);
  };
}
