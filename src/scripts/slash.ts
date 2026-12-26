/**
 * One cut across the screen, and the next section is behind it.
 *
 * A bright line crosses, the page opens into dark along that line, the scroll
 * happens unseen, and the two halves part. Transforms only, about 0.9 s, and
 * plain scrolling for anyone who has asked for less motion.
 */
let running = false;

export async function slashTo(target: HTMLElement, onCut?: () => void): Promise<void> {
  const land = () => {
    target.scrollIntoView({ behavior: 'instant' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return land();
  if (running) return;
  running = true;

  const veil = document.createElement('div');
  veil.className = 'slash';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<div><i class="slash-top"></i><i class="slash-low"></i><i class="slash-line"></i></div>';
  document.body.append(veil);
  const [top, low, line] = Array.from(veil.querySelectorAll('i')) as [HTMLElement, HTMLElement, HTMLElement];

  const play = (el: HTMLElement, frames: Keyframe[], duration: number, easing: string, delay = 0) =>
    el.animate(frames, { duration, easing, delay, fill: 'both' }).finished;
  const sharp = 'cubic-bezier(.75,0,.2,1)';

  try {
    onCut?.();
    play(line, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 170, 'cubic-bezier(.3,0,.1,1)');
    await Promise.all([top, low].map((el) => play(el, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], 260, sharp, 130)));
    land();
    // Give the new position one frame to paint before uncovering it.
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    play(line, [{ opacity: 1 }, { opacity: 0 }], 260, 'ease-out');
    await Promise.all([
      play(top, [{ transform: 'none' }, { transform: 'translateY(-100%)' }], 520, sharp),
      play(low, [{ transform: 'none' }, { transform: 'translateY(100%)' }], 520, sharp),
    ]);
  } finally {
    veil.remove();
    running = false;
  }
}
