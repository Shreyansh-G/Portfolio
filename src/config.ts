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
    'Shreyansh Gupta — ECE undergraduate at NIT Patna working across AI/ML, graph learning and full-stack development. Open to software, AI/ML, hardware and applied research roles. Published at IEEE MIGARS 2026 and MIND 2025, Amazon MLSS 2025, Codeforces Specialist.',
  tagline: 'SDE · AI/ML Engineer · Researcher · ECE @ NIT Patna',
  avatar: 'https://avatars.githubusercontent.com/u/159716085?v=4',
  resume: '/Resume_Ind_SG.pdf',
  /** What the file is called once a recruiter has saved it */
  resumeName: 'Shreyansh_Gupta_Resume.pdf',
  /* Recruiters filter hard on location and graduation date, and neither was
     stated anywhere on the page. */
  location: 'Patna, India',
  graduation: 'July 2027',
  availability: 'Open to software, AI/ML and hardware roles',
} as const;

export const LINKS = {
  github: 'https://github.com/Shreyansh-G',
  githubRepos: 'https://github.com/Shreyansh-G?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/shreyansh-gupta-boy1234',
  kaggle: 'https://www.kaggle.com/shreyanshgupta007',
  leetcode: 'https://leetcode.com/u/Shreyansh_gupta_27/',
  email: 'shreyansh.2552@gmail.com',
} as const;

export const HERO = {
  firstName: 'Shreyansh',
  lastName: 'Gupta',
  /**
   * Each entry completes the sentence "I find …" and links to the project that
   * backs it up. Keep `what` and `where` short enough to sit on one line each.
   */
  finds: [
    { what: 'laundering rings', where: 'in 5 million transactions', href: '/projects/aml-gnn/' },
    { what: 'fake faces', where: 'in 9.4 milliseconds', href: '/projects/face-liveness/' },
    { what: 'wheat growth stages', where: 'in satellite data', href: '/projects/crop-phenology/' },
    { what: 'duplicate businesses', where: 'in 10 million records', href: '/projects/amazon-entity-resolution/' },
    { what: 'what’s missing', where: 'in any Indian town', href: '/projects/paridhi/' },
    { what: 'risky orders', where: 'in 2 clock cycles', href: '/projects/fpga-risk-checker/' },
  ],
  /** Names a recruiter already knows, along the foot of the hero. */
  proof: [
    { name: 'IEEE MIGARS 2026', detail: 'First-author paper, oral talk' },
    { name: 'ISRO & ESA', detail: 'Supported my thesis research' },
    { name: 'Amazon ML Summer School', detail: 'Top 3,000 of 60,000+' },
    { name: 'IIT Roorkee', detail: 'Machine learning intern' },
  ],
} as const;

/**
 * "What are you hiring for?" — three proofs per role, each linking to its
 * evidence. `subject` pre-fills the email so replying takes one click.
 */
export const HIRING = [
  {
    key: 'ml',
    label: 'AI / ML',
    pitch: 'Models tested on data they have never seen, then put online for anyone to try.',
    subject: 'AI/ML role',
    cta: 'Email me about an AI/ML role',
    proof: [
      { value: '81%', text: 'of the top 100 daily alerts are real laundering, out of 5 million transactions', source: 'AML-GNN', href: '/projects/aml-gnn/' },
      { value: 'Top 400', text: 'in the Amazon ML Challenge 2026, leading team 4Miracles', source: 'Business entity resolution', href: '/projects/amazon-entity-resolution/' },
      { value: '9.4 ms', text: 'to tell a real face from a photo, screen or mask, on an ordinary CPU', source: 'Face liveness for eKYC', href: '/projects/face-liveness/' },
    ],
  },
  {
    key: 'software',
    label: 'Software',
    pitch: 'Full-stack products you can open right now, with tests behind them.',
    subject: 'Software role',
    cta: 'Email me about a software role',
    proof: [
      { value: '40 tests', text: 'in CI behind a React and TypeScript civic map that works in any Indian town', source: 'Paridhi', href: '/projects/paridhi/' },
      { value: '19 endpoints', text: 'serve a Hindi-first crop app built for wheat farmers', source: 'PhenoCrop Field', href: '/projects/crop-phenology/' },
      { value: '600+', text: 'problems solved. Codeforces Specialist, LeetCode 1718', source: 'LeetCode', href: LINKS.leetcode },
    ],
  },
  {
    key: 'research',
    label: 'Research',
    pitch: 'Two accepted papers, and comparisons set up so the result can be trusted.',
    subject: 'Research role',
    cta: 'Email me about a research role',
    proof: [
      { value: '0.7765', text: 'macro-F1 on fields the model had never seen. First author, oral talk at IEEE MIGARS 2026', source: 'Crop growth stages', href: '/projects/crop-phenology/' },
      { value: '89.72%', text: 'accuracy on citation sentiment, above the earlier best of 89.61%. Co-author, MIND 2025', source: 'Citation sentiment', href: '/projects/citation-sentiment/' },
      { value: '8 models', text: 'compared for mapping farm boundaries, with a manuscript in preparation for CVPR', source: 'IIT Roorkee internship', href: '/#experience' },
    ],
  },
  {
    key: 'hardware',
    label: 'Hardware',
    pitch: 'Digital and analog design, checked in simulation before I claim a number.',
    subject: 'Hardware role',
    cta: 'Email me about a hardware role',
    proof: [
      { value: '2 cycles', text: 'to accept or reject a stock order, the same for every order', source: 'Order risk checker, SystemVerilog', href: '/projects/fpga-risk-checker/' },
      { value: '62 dB', text: 'of gain from a two-stage op-amp in 45 nm, with a clean DRC and LVS', source: 'CMOS op-amp, Cadence', href: '/projects/cmos-opamp/' },
      { value: '8.30', text: 'CGPA in Electronics and Communication Engineering', source: 'NIT Patna', href: '/#about' },
    ],
  },
] as const;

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
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#about', label: 'About' },
  { href: '#achievements', label: 'Achievements' },
] as const;

export const PROJECT_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'graph', label: 'Graphs & NLP' },
  { key: 'web', label: 'Web & Mobile' },
  { key: 'systems', label: 'Hardware & Systems' },
] as const;
