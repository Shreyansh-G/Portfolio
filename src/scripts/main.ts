/**
 * Page interactions: background scenes, nav, typing effect, scroll reveal,
 * stat counters, project filtering and the hero character parallax.
 *
 * Everything honours prefers-reduced-motion, and both canvases pause when
 * offscreen or when the tab is hidden.
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Hero scene ───────────────────────────────────────────────────────
   2D canvas, ~5KB. It renders one static frame under reduced-motion rather
   than being skipped entirely, so the composition still reads. */
const heroSection = document.getElementById('hero');
const heroCanvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
if (heroSection && heroCanvas) {
  import('./hero-scene').then(({ initHeroScene }) => initHeroScene(heroSection, heroCanvas));
}

/* ── Page-wide orbital field ──────────────────────────────────────────
   Carries the hero's sky down behind every section so the palette reads
   as one surface rather than a themed banner on a flat page. */
const fieldCanvas = document.getElementById('orbital-field') as HTMLCanvasElement | null;
if (fieldCanvas) {
  import('./orbital-field').then(({ initOrbitalField }) => initOrbitalField(fieldCanvas));
}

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

/* ── Typed subtitle ──────────────────────────────────────────────────── */
const typedEl = document.getElementById('typed-text');
if (typedEl) {
  const phrases: string[] = JSON.parse(typedEl.dataset.phrases ?? '[]');

  if (prefersReducedMotion) {
    // Show the first phrase statically rather than animating.
    typedEl.textContent = phrases[0] ?? '';
  } else if (phrases.length > 0) {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeLoop = (): void => {
      const word = phrases[phraseIndex]!;
      if (!deleting) {
        typedEl.textContent = word.substring(0, ++charIndex);
        if (charIndex === word.length) {
          deleting = true;
          window.setTimeout(typeLoop, 2200);
          return;
        }
      } else {
        typedEl.textContent = word.substring(0, --charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(typeLoop, 300);
          return;
        }
      }
      window.setTimeout(typeLoop, deleting ? 50 : 80);
    };
    window.setTimeout(typeLoop, 800);
  }
}

/* ── Scroll reveal ───────────────────────────────────────────────────── */
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'))
          : [];
        siblings.forEach((el, i) => window.setTimeout(() => el.classList.add('visible'), i * 90));
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

/* ── Stat counters ───────────────────────────────────────────────────── */
function animateCounter(el: HTMLElement, target: number, duration = 1800): void {
  if (prefersReducedMotion) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  const step = (now: number): void => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      animateCounter(el, Number.parseInt(el.dataset.target ?? '0', 10));
      counterObserver.unobserve(el);
    }
  },
  { threshold: 0.5 },
);
document.querySelectorAll<HTMLElement>('.counter').forEach((el) => counterObserver.observe(el));

/* ── Project filter ──────────────────────────────────────────────────── */
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.fbn'));
const projectCards = Array.from(document.querySelectorAll<HTMLElement>('.proj'));

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
    const filter = btn.dataset.f;
    projectCards.forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.cat !== filter);
    });
  });
});


/* ── Character parallax ──────────────────────────────────────────────
   The figure drifts against the canvas sky on pointer move. Deliberately
   small (12px max) — enough to add depth, not enough to look like it's
   sliding around. Skipped on touch, where there is no hover to track. */
const heroChar = document.querySelector<HTMLElement>('.hero-char');

if (heroSection && heroChar && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  let charTicking = false;

  heroSection.addEventListener(
    'mousemove',
    (e) => {
      if (charTicking) return;
      charTicking = true;
      requestAnimationFrame(() => {
        const r = heroSection.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        heroChar.style.transform = `translate3d(${-dx * 12}px, ${-dy * 8}px, 0)`;
        charTicking = false;
      });
    },
    { passive: true },
  );

  heroSection.addEventListener('mouseleave', () => {
    heroChar.style.transform = '';
  });
}

/* ── Smooth scroll ───────────────────────────────────────────────────── */
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});
