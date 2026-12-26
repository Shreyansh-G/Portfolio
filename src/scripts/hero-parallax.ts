/**
 * Cursor parallax for the hero scene.
 *
 * Writes two custom properties on the hero element once per frame; CSS
 * multiplies them by each layer's own `--d` depth. That keeps this to a single
 * style write per frame no matter how many layers the scene grows to.
 *
 * The pointer target is eased rather than applied directly, so the scene
 * settles instead of snapping — the thing that makes it read as depth rather
 * than as a mouse-follow effect.
 */

/**
 * Max travel for a layer at depth 1.0, as a fraction of hero width.
 *
 * Measured off the source animation: its foreground tree shifts about 1.25% of
 * frame width across a partial cursor sweep. At depth 0.30 that implies roughly
 * 4% at depth 1.0. A fixed pixel figure was the earlier mistake — 26px reads as
 * a firm push on a laptop and as nothing at all on a 4K display.
 */
const RANGE_RATIO = 0.04;
/** Clamped so the effect stays sane on very small and very large screens. */
const RANGE_MIN = 22;
const RANGE_MAX = 96;
/** Scene pushes in slightly toward the cursor, as the source does. */
const SCALE_RANGE = 0.028;
/** Per-frame easing toward the pointer. Lower is heavier. */
const EASE = 0.075;

export function initHeroParallax(hero: HTMLElement): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let targetX = 0;
  let targetY = 0;
  let targetS = 0;
  let targetT = 0.5;
  let currentX = 0;
  let currentY = 0;
  let currentS = 0;
  let currentT = 0.5;
  let frame = 0;
  let running = false;

  function onPointerMove(e: PointerEvent): void {
    const r = hero.getBoundingClientRect();
    if (r.height === 0) return;
    const range = Math.min(RANGE_MAX, Math.max(RANGE_MIN, r.width * RANGE_RATIO));
    // -1 .. 1 from the centre of the hero. Inverted so the scene drifts
    // against the cursor, which is what reads as looking "into" the picture.
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    targetX = -nx * 2 * range;
    targetY = -ny * 2 * range * 0.55;
    // 0 at the left edge, 1 at the right. The figure uses this to turn toward
    // the cursor by cross-fading between its three views.
    targetT = nx + 0.5;
    // Push in as the cursor leaves centre. Scale only ever goes up, so it can
    // never expose an edge of the covered stage.
    targetS = Math.min(1, Math.hypot(nx, ny) * 2) * SCALE_RANGE;
  }

  function tick(): void {
    currentX += (targetX - currentX) * EASE;
    currentY += (targetY - currentY) * EASE;
    currentS += (targetS - currentS) * EASE;
    currentT += (targetT - currentT) * EASE;
    hero.style.setProperty('--mx', currentX.toFixed(2) + 'px');
    hero.style.setProperty('--my', currentY.toFixed(2) + 'px');
    hero.style.setProperty('--ms', (1 + currentS).toFixed(4));
    hero.style.setProperty('--turn', currentT.toFixed(3));

    // Park the loop once it has effectively caught up, and let a pointer move
    // or a resume restart it. An idle hero costs nothing.
    if (
      Math.abs(targetX - currentX) < 0.05 &&
      Math.abs(targetY - currentY) < 0.05 &&
      Math.abs(targetS - currentS) < 0.0002 &&
      Math.abs(targetT - currentT) < 0.002
    ) {
      running = false;
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function start(): void {
    if (running || reduced.matches) return;
    running = true;
    frame = requestAnimationFrame(tick);
  }

  function stop(): void {
    cancelAnimationFrame(frame);
    running = false;
  }

  function onMove(e: PointerEvent): void {
    if (reduced.matches) return;
    onPointerMove(e);
    start();
  }

  function onLeave(): void {
    targetX = 0;
    targetY = 0;
    targetS = 0;
    targetT = 0.5;
    start();
  }

  // Only track a real pointer. Touch drags would fight the scroll.
  const fine = window.matchMedia('(pointer: fine)');

  // On a touch screen the figure glances at the copy by itself, once, and then
  // toward wherever the visitor taps.
  let glance = 0;
  function onTap(e: PointerEvent): void {
    targetT = e.clientX / window.innerWidth;
    start();
  }

  function bind(): void {
    if (!fine.matches) {
      hero.addEventListener('pointerdown', onTap, { passive: true });
      glance ||= window.setTimeout(() => { targetT = 0.2; start(); }, 2600);
      return;
    }
    window.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });
  }

  function unbind(): void {
    window.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
    hero.removeEventListener('pointerdown', onTap);
  }

  // Stop entirely once the hero scrolls away — no work for a scene nobody sees.
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) bind();
      else {
        unbind();
        stop();
      }
    },
    { threshold: 0 },
  );
  io.observe(hero);

  function onVisibility(): void {
    if (document.hidden) stop();
  }
  document.addEventListener('visibilitychange', onVisibility);

  function onReducedChange(): void {
    if (reduced.matches) {
      stop();
      hero.style.removeProperty('--mx');
      hero.style.removeProperty('--my');
      hero.style.removeProperty('--ms');
      hero.style.removeProperty('--turn');
    }
  }
  reduced.addEventListener('change', onReducedChange);

  return () => {
    io.disconnect();
    unbind();
    stop();
    document.removeEventListener('visibilitychange', onVisibility);
    reduced.removeEventListener('change', onReducedChange);
  };
}
