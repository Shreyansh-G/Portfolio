/**
 * Paints the two portraits in the face-liveness visual.
 *
 * Both are the same small height map of a face. On the left it displaces the
 * lines, so the head has depth and can turn toward the cursor. On the right it
 * only shades them, so the "photo" stays flat however you look at it, and the
 * edge of the phone gives it away.
 */
const LINES = 38;
const SAMPLES = 72;
const TOP = -1.3;
const BOTTOM = 1.24;
const SIDE = 1.18;
const INK = '255,246,230';
const GROUND = '#170F1C';
const SCAN = 3400;
const HOLD = 3200;

const bell = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s));

function relief(u: number, v: number): number {
  const half = 0.76 - 0.2 * Math.max(0, v) ** 1.6;
  const r = (u / half) ** 2 + (v / 1.1) ** 2;
  let h = 0;
  if (r < 1) {
    h = Math.sqrt(1 - r) * 0.66;
    const eyes = (s: number) => bell(u - 0.29, s) + bell(u + 0.29, s);
    const bridge = v > -0.34 && v < 0.27 ? ((v + 0.34) / 0.61) ** 1.25 : 0;
    h += bell(u, 0.08) * bridge * 0.27 + bell(u, 0.13) * bell(v - 0.21, 0.07) * 0.13;
    h += eyes(0.17) * (bell(v + 0.36, 0.06) * 0.1 - bell(v + 0.18, 0.08) * 0.17);
    h += eyes(0.085) * bell(v + 0.18, 0.045) * 0.09;
    h += bell(u, 0.18) * (bell(v - 0.45, 0.035) * 0.08 - bell(v - 0.51, 0.018) * 0.07 + bell(v - 0.565, 0.04) * 0.1);
    h += bell(u, 0.17) * bell(v - 0.85, 0.1) * 0.1;
    h += (bell(u - 0.44, 0.14) + bell(u + 0.44, 0.14)) * bell(v - 0.14, 0.18) * 0.06;
  }
  // Neck and shoulders, so it reads as a person and not a mask.
  if (v > 0.9) {
    const neck = bell(u, 0.3) * 0.26 * Math.min(1, (v - 0.9) * 6);
    const shoulders = v > 1.05 ? Math.max(0, 1 - (u / 1.1) ** 2) * 0.2 * Math.min(1, (v - 1.05) * 7) : 0;
    h = Math.max(h, neck, shoulders);
  }
  return h;
}

export function initLiveness(root: HTMLElement): void {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const us = Array.from({ length: SAMPLES + 1 }, (_, i) => -SIDE + (2 * SIDE * i) / SAMPLES);
  const vs = Array.from({ length: LINES }, (_, i) => TOP + ((BOTTOM - TOP) * i) / (LINES - 1));
  const heights = vs.map((v) => us.map((u) => relief(u, v)));
  // Light from the upper left, turned into line weight for the flat portrait.
  const weights = vs.map((v) => us.map((u) => {
    const e = 0.012;
    if (relief(u, v) === 0) return 0.05;
    const dx = (relief(u + e, v) - relief(u - e, v)) / (2 * e);
    const dy = (relief(u, v + e) - relief(u, v - e)) / (2 * e);
    return Math.max(0.06, (dx * 0.42 + dy * 0.5 + 0.62) / Math.hypot(dx, dy, 1));
  }));

  let w = 0;
  let h = 0;
  let unit = 0;
  function size(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = root.clientWidth;
    h = root.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    unit = Math.min(w * 0.178, h * 0.284);
  }

  /** 0 away from the scan line, 1 right on it */
  const lit = (v: number, scan: number) => bell(v - scan, 0.09);

  function person(cx: number, cy: number, yaw: number, scan: number): void {
    const c = ctx!;
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    vs.forEach((v, l) => {
      const row = heights[l]!;
      const ridge = new Path2D();
      us.forEach((u, s) => {
        const x = cx + (u * cos + row[s]! * sin) * unit;
        const y = cy + (v - row[s]! * 0.4) * unit;
        if (s) ridge.lineTo(x, y);
        else ridge.moveTo(x, y);
      });
      // Hide whatever lies behind this ridge, then draw it.
      const front = new Path2D(ridge);
      front.lineTo(cx + SIDE * unit, cy + (v + 0.6) * unit);
      front.lineTo(cx - SIDE * unit, cy + (v + 0.6) * unit);
      front.closePath();
      c.fillStyle = GROUND;
      c.fill(front);

      const glow = lit(v, scan);
      const tint = glow > 0.25 ? '255,184,101' : INK;
      const fade = c.createLinearGradient(cx - SIDE * unit, 0, cx + SIDE * unit, 0);
      const a = 0.6 + glow * 0.4;
      fade.addColorStop(0, `rgba(${tint},0)`);
      fade.addColorStop(0.24, `rgba(${tint},${a})`);
      fade.addColorStop(0.76, `rgba(${tint},${a})`);
      fade.addColorStop(1, `rgba(${tint},0)`);
      c.strokeStyle = fade;
      c.lineWidth = 1.1 + glow * 1.5;
      c.stroke(ridge);
    });
  }

  function photo(cx: number, cy: number, scan: number): void {
    const c = ctx!;
    const pw = unit * 1.86;
    const ph = unit * 3.02;
    const y0 = cy - unit * 1.6;
    c.beginPath();
    c.roundRect(cx - pw / 2, y0, pw, ph, unit * 0.2);
    c.fillStyle = '#20152A';
    c.fill();
    c.strokeStyle = 'rgba(230,58,109,.95)';
    c.lineWidth = 2;
    c.stroke();
    c.save();
    c.beginPath();
    c.roundRect(cx - pw / 2 + 6, y0 + 6, pw - 12, ph - 12, unit * 0.15);
    c.clip();
    vs.forEach((v, l) => {
      const row = weights[l]!;
      const glow = lit(v, scan);
      const y = cy + (v - 0.14) * unit;
      c.fillStyle = `rgba(${glow > 0.25 ? '255,143,174' : INK},${0.62 + glow * 0.38})`;
      c.beginPath();
      us.forEach((u, s) => c[s ? 'lineTo' : 'moveTo'](cx + u * 0.86 * unit, y - (row[s]! * unit) / 32));
      for (let s = SAMPLES; s >= 0; s--) c.lineTo(cx + us[s]! * 0.86 * unit, y + (row[s]! * unit) / 32);
      c.fill();
    });
    // Glare across the glass.
    const glare = c.createLinearGradient(cx - pw / 2, y0, cx + pw / 2, y0 + ph * 0.7);
    glare.addColorStop(0.3, 'rgba(255,255,255,0)');
    glare.addColorStop(0.42, 'rgba(255,255,255,.13)');
    glare.addColorStop(0.5, 'rgba(255,255,255,0)');
    c.fillStyle = glare;
    c.fillRect(cx - pw / 2, y0, pw, ph);
    c.restore();
  }

  function draw(yaw: number, scan: number): void {
    const c = ctx!;
    c.fillStyle = GROUND;
    c.fillRect(0, 0, w, h);
    const cy = h * 0.5;
    person(w * 0.27, cy + unit * 0.1, yaw, scan);
    photo(w * 0.73, cy, scan);
    if (scan < BOTTOM + 0.2 && scan > TOP - 0.2) {
      const y = cy + scan * unit;
      const beam = c.createLinearGradient(0, 0, w, 0);
      beam.addColorStop(0, 'rgba(255,184,101,0)');
      beam.addColorStop(0.5, 'rgba(255,184,101,.85)');
      beam.addColorStop(1, 'rgba(255,184,101,0)');
      c.fillStyle = beam;
      c.fillRect(0, y, w, 1.5);
    }
  }

  size();
  new ResizeObserver(() => { size(); draw(yawNow, 9); }).observe(root);

  let yawNow = 0.42;
  let yawGoal = 0.42;
  draw(yawNow, 9);
  if (still) return;

  let idle = true;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || !raf) return;
    const box = root.getBoundingClientRect();
    idle = false;
    yawGoal = Math.max(-0.75, Math.min(0.75, ((e.clientX - (box.left + box.width * 0.27)) / window.innerWidth) * 1.9));
  }, { passive: true });

  let raf = 0;
  let begun = 0;
  function frame(now: number): void {
    begun ||= now;
    const t = (now - begun) % (SCAN + HOLD);
    const scanning = t < SCAN;
    root.classList.toggle('is-scanning', scanning);
    if (idle) yawGoal = Math.sin(now / 1500) * 0.5;
    yawNow += (yawGoal - yawNow) * 0.07;
    draw(yawNow, scanning ? TOP - 0.3 + (BOTTOM - TOP + 0.6) * (t / SCAN) : 9);
    raf = requestAnimationFrame(frame);
  }

  let onScreen = false;
  const sync = () => {
    if (onScreen && !document.hidden) raf ||= requestAnimationFrame(frame);
    else { cancelAnimationFrame(raf); raf = 0; }
  };
  new IntersectionObserver(([entry]) => { onScreen = entry!.isIntersecting; sync(); }, { threshold: 0.15 }).observe(root);
  document.addEventListener('visibilitychange', sync);
}
