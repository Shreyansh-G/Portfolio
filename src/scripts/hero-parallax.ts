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

/** Max travel in px for a layer at depth 1.0. */
const RANGE = 26;
/** Per-frame easing toward the pointer. Lower is heavier. */
const EASE = 0.075;

export function initHeroParallax(hero: HTMLElement): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = 0;
  let running = false;

  function onPointerMove(e: PointerEvent): void {
    const r = hero.getBoundingClientRect();
    if (r.height === 0) return;
    // -1 .. 1 from the centre of the hero. Inverted so the scene drifts
    // against the cursor, which is what reads as looking "into" the picture.
    targetX = -((e.clientX - r.left) / r.width - 0.5) * 2 * RANGE;
    targetY = -((e.clientY - r.top) / r.height - 0.5) * 2 * RANGE * 0.55;
  }

  function tick(): void {
    currentX += (targetX - currentX) * EASE;
    currentY += (targetY - currentY) * EASE;
    hero.style.setProperty('--mx', currentX.toFixed(2) + 'px');
    hero.style.setProperty('--my', currentY.toFixed(2) + 'px');

    // Park the loop once it has effectively caught up, and let a pointer move
    // or a resume restart it. An idle hero costs nothing.
    if (Math.abs(targetX - currentX) < 0.05 && Math.abs(targetY - currentY) < 0.05) {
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
    start();
  }

  // Only track a real pointer. Touch drags would fight the scroll.
  const fine = window.matchMedia('(pointer: fine)');

  function bind(): void {
    if (!fine.matches) return;
    window.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });
  }

  function unbind(): void {
    window.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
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
