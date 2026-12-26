/**
 * Finishes the hero sentence, "I find …", with one project after another.
 *
 * The bar under the active example is a CSS animation, and its end is what
 * advances the line. So pausing the bar (hover, focus, off screen) pauses the
 * rotation too, with no timer to keep in step. Choosing an example stops it.
 */
interface Find { what: string; where: string; href: string }

const CLOSED = 'polygon(0 -20%, 0 -20%, -12% 120%, -12% 120%)';
const OPEN = 'polygon(0 -20%, 112% -20%, 100% 120%, -12% 120%)';
const GONE = 'polygon(112% -20%, 112% -20%, 100% 120%, 100% 120%)';

export function initHeroLine(root: HTMLElement): void {
  const finds: Find[] = JSON.parse(root.dataset.finds ?? '[]');
  const link = root.querySelector<HTMLAnchorElement>('.find-link')!;
  const what = root.querySelector<HTMLElement>('.find-what')!;
  const where = root.querySelector<HTMLElement>('.find-where')!;
  const ticks = Array.from(root.querySelectorAll<HTMLButtonElement>('.find-ticks button'));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (finds.length < 2) return;

  let turn = 0;

  function mark(n: number): void {
    ticks.forEach((t, i) => {
      t.classList.toggle('is-on', i === n);
      t.setAttribute('aria-pressed', String(i === n));
    });
  }

  function write(n: number): void {
    const f = finds[n]!;
    what.textContent = f.what;
    where.textContent = f.where;
    link.href = f.href;
  }

  async function show(n: number): Promise<void> {
    const mine = ++turn;
    mark(n);
    if (still) return write(n);
    const parts = [what, where];
    await Promise.all(parts.map((el) =>
      el.animate([{ clipPath: OPEN }, { clipPath: GONE }], { duration: 240, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' }).finished,
    ));
    if (mine !== turn) return;
    write(n);
    parts.forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ clipPath: CLOSED }, { clipPath: OPEN }], { duration: 520, delay: i * 90, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' });
    });
  }

  root.querySelector<HTMLElement>('.find-ticks')!.hidden = false;
  mark(0);
  ticks.forEach((t, i) => {
    t.addEventListener('click', () => {
      root.classList.remove('is-auto');
      void show(i);
    });
    t.addEventListener('animationend', () => {
      if (root.classList.contains('is-auto')) void show((i + 1) % finds.length);
    });
  });

  if (still) return;
  root.classList.add('is-auto');
  new IntersectionObserver(([e]) => root.classList.toggle('is-away', !e!.isIntersecting)).observe(root);
}
