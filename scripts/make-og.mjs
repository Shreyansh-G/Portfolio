/**
 * Generates public/og-image.png (1200x630).
 *
 * Social platforms do not render SVG in og:image, so this rasterises the
 * card at build-availability time. Re-run with `npm run og` after changing
 * the name, tagline or palette.
 */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const W = 1200, H = 630;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stop-color="#2A1024"/>
      <stop offset="45%" stop-color="#5E1A38"/>
      <stop offset="100%" stop-color="#140E18"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.78" cy="0.34" r="0.5">
      <stop offset="0%" stop-color="#FFB865" stop-opacity="0.85"/>
      <stop offset="35%" stop-color="#FF7A4D" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#E63A6D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#140E18" stop-opacity="0.92"/>
      <stop offset="60%" stop-color="#140E18" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#140E18" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <rect width="${W}" height="${H}" fill="url(#sun)"/>
  <circle cx="936" cy="214" r="52" fill="#FFD9A8"/>
  <rect width="${W}" height="${H}" fill="url(#scrim)"/>

  <!-- ridge -->
  <path d="M0 548 C 180 516, 320 578, 520 550 C 720 522, 900 582, 1200 542 L1200 630 L0 630 Z" fill="#7E1E42" opacity="0.85"/>
  <path d="M0 590 C 220 566, 380 606, 620 584 C 860 562, 1020 604, 1200 578 L1200 630 L0 630 Z" fill="#3C102A"/>

  <!-- registration cross -->
  <g stroke="#E63A6D" stroke-width="2">
    <line x1="72" y1="64" x2="72" y2="92"/><line x1="58" y1="78" x2="86" y2="78"/>
  </g>

  <text x="72" y="150" font-family="JetBrains Mono, monospace" font-size="19"
        letter-spacing="4" fill="#FFB865">SDE · AI/ML ENGINEER · RESEARCHER</text>

  <text x="68" y="272" font-family="Instrument Serif, Georgia, serif" font-size="106" fill="#FFF6E6">Shreyansh</text>
  <text x="68" y="382" font-family="Instrument Serif, Georgia, serif" font-size="106" font-style="italic" fill="#E63A6D">Gupta</text>

  <line x1="72" y1="428" x2="640" y2="428" stroke="#FFF6E6" stroke-opacity="0.22" stroke-width="1"/>

  <text x="72" y="466" font-family="JetBrains Mono, monospace" font-size="20" fill="#C9B8B0">ECE @ NIT Patna · Graduating June 2027 · Patna, India</text>
  <text x="72" y="508" font-family="JetBrains Mono, monospace" font-size="19" fill="#C9B8B0">IEEE MIGARS 2026 · MIND 2025 · Amazon MLSS &#8217;25</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
writeFileSync('public/og-image.png', png);
console.log(`public/og-image.png written — ${(png.length / 1024).toFixed(1)} KB, ${W}x${H}`);
