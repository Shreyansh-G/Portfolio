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
