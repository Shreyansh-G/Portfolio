/**
 * Single source of truth for identity, links and hero copy.
 * Everything the old index.html hardcoded in markup now lives here.
 */

export const SITE = {
  name: 'Shreyansh Gupta',
  /** Used to auto-bold your name in publication author lists */
  author: 'Shreyansh Gupta',
  initials: 'SG',
  title: 'Shreyansh Gupta — SDE, AI/ML Engineer & Researcher',
  description:
    'Shreyansh Gupta — ECE undergraduate at NIT Patna working across AI/ML, graph learning and full-stack development. Open to SDE, SWE, AI/ML engineering and applied research roles. Published at IEEE MIGARS 2026 and MIND 2025, Amazon MLSS 2025, Codeforces Specialist.',
  tagline: 'SDE · AI/ML Engineer · Researcher · ECE @ NIT Patna',
  avatar: 'https://avatars.githubusercontent.com/u/159716085?v=4',
  resume: '/Resume_Ind_SG.pdf',
  /* Recruiters filter hard on location and graduation date, and neither was
     stated anywhere on the page. */
  location: 'Patna, India',
  graduation: 'June 2027',
  availability: 'Open to SDE / SWE and AI-ML roles — 2026 internships, 2027 new grad',
} as const;

export const LINKS = {
  github: 'https://github.com/Shreyansh-G',
  githubRepos: 'https://github.com/Shreyansh-G?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/shreyansh-gupta-boy1234',
  kaggle: 'https://www.kaggle.com/shreyanshgupta007',
  email: 'shreyansh.2552@gmail.com',
} as const;

export const HERO = {
  greeting: "Hello, I'm",
  firstName: 'Shreyansh',
  lastName: 'Gupta',
  /* "work across" rather than "specialize in" — the evidence spans research
     and shipped product, and claiming a single narrow specialism both
     undersells that and reads as overclaiming. */
  subtitlePrefix: 'I work across ',
  typedPhrases: [
    'Machine Learning Engineering',
    'Applied AI Research',
    'Graph & Representation Learning',
    'Computer Vision',
    'Software Engineering',
    'Full-Stack Development',
    'Large Language Models',
    'Algorithms & Problem Solving',
  ],
  /** Supports **bold** inline markdown */
  bio: 'ECE @ **NIT Patna** · Building **ML systems** and **full-stack products** · Published at **IEEE MIGARS 2026** and **MIND 2025** · **Amazon MLSS ’25** · Codeforces **Specialist**',
  chips: [
    { num: '2', plus: false, countUp: false, label: 'Accepted Papers' },
    { num: '450', plus: true, countUp: true, label: 'DSA Solved' },
    { num: '8.38', plus: false, countUp: false, label: 'CGPA / 10' },
    { num: 'Top 3K', plus: false, countUp: false, label: "Amazon MLSS '25" },
  ],
  roleBubbles: [
    { emoji: '🤖', label: 'AI Engineer' },
    { emoji: '📊', label: 'ML Engineer' },
    { emoji: '📈', label: 'Data Scientist' },
    { emoji: '💻', label: 'Software Engineer' },
    { emoji: '🔬', label: 'Research Scientist' },
    { emoji: '🧠', label: 'Deep Learning' },
  ],
} as const;

/**
 * Hero character.
 *
 * mode 'svg'     — built-in vector figure. No image request.
 * mode 'single'  — one PNG. Drop it in public/ and set `src`.
 * mode 'layered' — best result. Cut one illustration into parts in any image
 *                  editor, export each as a transparent PNG, and list them
 *                  back-to-front. Each layer gets its own wind cycle, which is
 *                  what sells it as a character rather than a sticker.
 *
 * For a backlit hero, art should be lit from the UPPER LEFT to match the sun.
 */
export const CHARACTER = {
  mode: 'svg' as 'svg' | 'single' | 'layered',
  src: '/hero-character.png',
  alt: 'Illustrated figure overlooking a horizon',
  layers: [
    { src: '/char/1-hair-back.png', duration: 4.1, amplitude: 2.2 },
    { src: '/char/2-cloak.png', duration: 5.2, amplitude: 3.6 },
    { src: '/char/3-body.png', duration: 0, amplitude: 0 },
    { src: '/char/4-hair-front.png', duration: 3.3, amplitude: 5 },
    { src: '/char/5-accessory.png', duration: 3.8, amplitude: 4.4 },
  ],
} as const;

/**
 * Hero scene — a layered festival backdrop with depth-scaled cursor parallax.
 *
 * The artwork is adapted under CC BY 4.0; see the credit in Footer.astro. The
 * layers were extracted from the source file and re-animated here, so the page
 * needs no animation runtime — just images and ~40 lines of transform code.
 *
 * FIGURE SLOT: the artwork's own character was painted into it, so she was
 * located by template-matching and repaired out — the base image ships without
 * her. Her old spot is where the figure stands, shifted right of centre.
 *
 * Drop a transparent PNG/WebP into public/hero/ and point `figure.src` at it.
 * While `src` is empty the built-in SVG figure holds the position, so the
 * composition is never missing its subject.
 */
export const HERO_SCENE = {
  figure: {
    /**
     * Three views. `back` is the base and is always drawn; `left` and `right`
     * fade in over it as the cursor approaches that side, so the figure turns
     * to follow the pointer. Set all three to '' to fall back to the built-in
     * SVG silhouette.
     */
    views: {
      back: '/hero/fig-back.webp',
      left: '/hero/fig-left.webp',
      right: '/hero/fig-right.webp',
    },
    alt: 'Illustrated swordsman overlooking the skyline',
    /** % of the ARTWORK, not the window — the figure scales and moves with the
        scene, so it stays planted in the composition at every screen size. */
    left: 55,
    /** Anchored to the artwork's floor, matching where the original stood. */
    bottom: 4,
    /** Sized by HEIGHT, with width following the art's own aspect. Sizing a
        standing figure by width makes it grow taller than the hero on wide
        screens — head and feet end up cropped. */
    height: 62,
    /** 0 = pinned to the horizon, 1 = moves fully with the cursor. */
    depth: 0.45,
  },
} as const;

export const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#techstack', label: 'Tech Stack' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
] as const;

export const PROJECT_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'nlp', label: 'NLP / Research' },
  { key: 'web', label: 'Web / Mobile' },
  { key: 'systems', label: 'Systems' },
] as const;
