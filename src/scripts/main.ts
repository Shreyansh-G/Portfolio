/**
 * Page interactions: the hero scene and sentence, nav, the role picker,
 * project pictures and filtering, and the blade-cut transition.
 *
 * Everything honours prefers-reduced-motion, and every animation pauses when
 * offscreen or when the tab is hidden.
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Hero scene ───────────────────────────────────────────────────────
   The backdrop is now layered artwork rather than a painted canvas, so the
   only script it needs is the cursor parallax. It no-ops under reduced-motion
   and on coarse pointers, where the scene simply sits still. */
const heroSection = document.getElementById('hero');
let gust = (): void => {};
if (heroSection && document.getElementById('hero-scene')) {
  import('./hero-parallax').then(({ initHeroParallax }) => initHeroParallax(heroSection));
  const embers = document.getElementById('hero-embers') as HTMLCanvasElement | null;
  if (embers) {
    import('./hero-embers').then(({ initEmbers }) => {
      gust = initEmbers(embers, heroSection).gust;
    });
  }
}

const heroFind = document.getElementById('hero-find');
if (heroFind) import('./hero-line').then(({ initHeroLine }) => initHeroLine(heroFind));

const fitRoot = document.getElementById('fit-root');
if (fitRoot) import('./fit').then(({ initFit }) => initFit(fitRoot));

/* ── Project pictures ─────────────────────────────────────────────────
   Their CSS animations only run while on screen; the interactive ones fetch
   their script shortly before they are needed. */
const pictures = Array.from(document.querySelectorAll<HTMLElement>('[data-visual]'));
const awake = new IntersectionObserver((entries) => {
  for (const e of entries) e.target.classList.toggle('is-awake', e.isIntersecting);
});
pictures.forEach((el) => awake.observe(el));

function whenNear(selector: string, start: (el: HTMLElement) => void): void {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  const near = new IntersectionObserver(([e]) => {
    if (!e!.isIntersecting) return;
    near.disconnect();
    start(el);
  }, { rootMargin: '600px 0px' });
  near.observe(el);
}
whenNear('[data-ring]', (el) => import('./ring-game').then(({ initRingGame }) => initRingGame(el)));
whenNear('[data-liveness]', (el) => import('./liveness').then(({ initLiveness }) => initLiveness(el)));
whenNear('[data-checker]', (el) => import('./order-checker').then(({ initOrderChecker }) => initOrderChecker(el)));

/* ── Navbar ──────────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-links');
const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
const navAnchors = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'));

function updateActiveNav(): void {
  let current = '';
  for (const section of sections) {
    if (window.scrollY >= section.offsetTop - 110) current = section.id;
  }
  for (const anchor of navAnchors) {
    anchor.classList.toggle('active', anchor.getAttribute('href') === `#${current}`);
  }
}

let scrollTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      navbar?.classList.toggle('scrolled', window.scrollY > 60);
      updateActiveNav();
      scrollTicking = false;
    });
  },
  { passive: true },
);
updateActiveNav();

hamburger?.addEventListener('click', () => {
  const open = navMenu?.classList.toggle('open') ?? false;
  hamburger.setAttribute('aria-expanded', String(open));
});

navMenu?.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  }),
);

/* ── Project filter ──────────────────────────────────────────────────── */
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.fbn'));
const projectCards = Array.from(document.querySelectorAll<HTMLElement>('.proj'));
const projectCount = document.getElementById('proj-count');

const showMore = document.getElementById('show-more');
let activeFilter = 'all';
let expanded = false;

/* "All" opens on the projects with a case study; the rest sit behind a button.
   Picking a category always shows everything in it. */
function renderProjects(): void {
  let shown = 0;
  let held = 0;
  projectCards.forEach((card) => {
    const match = activeFilter === 'all' || card.dataset.cat === activeFilter;
    const hold = match && activeFilter === 'all' && !expanded && 'extra' in card.dataset;
    card.classList.toggle('hidden', !match || hold);
    if (hold) held += 1;
    else if (match) shown += 1;
  });
  if (showMore) showMore.hidden = held === 0;
  if (projectCount) {
    projectCount.textContent = held ? `${shown} of ${shown + held} projects` : `${shown} project${shown === 1 ? '' : 's'}`;
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
    activeFilter = btn.dataset.f ?? 'all';
    renderProjects();
  });
});
showMore?.addEventListener('click', () => {
  expanded = true;
  renderProjects();
  // The button disappears, so hand keyboard focus to the first revealed project.
  projectCards.find((c) => 'extra' in c.dataset)?.querySelector('a')?.focus({ preventScroll: true });
});
if (projectCards.length) renderProjects();

/* The figure's parallax now comes from hero-parallax.ts, which drives it and
   the scenery from one shared pair of custom properties. Transforming the
   figure here as well would compound with its wrapper and double the travel. */

/* ── Smooth scroll ───────────────────────────────────────────────────── */
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    if ('slash' in a.dataset) {
      void import('./slash').then(({ slashTo }) => slashTo(target, gust));
      return;
    }
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

/* ── Copy email ──────────────────────────────────────────────────────── */
const copyButton = document.getElementById('copy-email') as HTMLButtonElement | null;
if (copyButton && navigator.clipboard) {
  copyButton.hidden = false;
  const label = copyButton.textContent;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email ?? '');
      copyButton.textContent = 'Copied ✓';
    } catch {
      copyButton.textContent = 'Press Ctrl+C';
      const address = copyButton.previousElementSibling;
      if (address) window.getSelection()?.selectAllChildren(address);
    }
    window.setTimeout(() => { copyButton.textContent = label; }, 2200);
  });
}

/* ── Card to case study ──────────────────────────────────────────────────
   Only the project being opened lends its picture and title to the page
   transition, so that one card grows into the next page and the rest are cut
   away. Browsers without cross-page transitions simply load the page. */
window.addEventListener('pageswap', (event) => {
  const { viewTransition, activation } = event as unknown as {
    viewTransition: unknown;
    activation: { entry: { url: string | null } } | null;
  };
  if (!viewTransition || !activation?.entry.url) return;
  document.querySelectorAll<HTMLElement>('.proj-visual, .proj-title').forEach((el) => {
    el.style.viewTransitionName = '';
  });
  const slug = new URL(activation.entry.url).pathname.match(/^\/projects\/([^/]+)/)?.[1];
  const card = slug ? document.querySelector<HTMLElement>(`.proj[data-slug="${CSS.escape(slug)}"]`) : null;
  if (!card) return;
  const box = card.getBoundingClientRect();
  if (box.bottom < 0 || box.top > window.innerHeight) return;
  card.querySelector<HTMLElement>('.proj-visual')?.style.setProperty('view-transition-name', 'proj-visual');
  card.querySelector<HTMLElement>('.proj-title')?.style.setProperty('view-transition-name', 'proj-title');
});
