/**
 * Prepare a hero figure for the scene slot.
 *
 *   node scripts/make-figure.mjs <input.png> [--slice=N,total] [--name=figure]
 *
 * Trims transparent padding, scales to the height the slot needs, converts to
 * WebP and writes it into public/hero/. Prints the exact config line to paste.
 *
 * --slice lets you pull one figure out of a turnaround sheet: `--slice=2,3`
 * takes the middle figure of three. It cuts on the sheet's own empty columns
 * rather than on fixed fractions, so uneven spacing still lands correctly.
 */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

/** The slot renders the figure at ~62% of stage height; this keeps it sharp on
    a 2x display without shipping more pixels than that needs. */
const TARGET_H = 1800;

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
const slice = args.find((a) => a.startsWith('--slice='))?.split('=')[1];
const equal = args.find((a) => a.startsWith('--equal='))?.split('=')[1];
const name = args.find((a) => a.startsWith('--name='))?.split('=')[1] ?? 'figure';

if (!input) {
  console.error('usage: node scripts/make-figure.mjs <input.png> [--equal=N,total] [--slice=N,total] [--name=out]');
  process.exit(1);
}
if (!existsSync(input)) {
  console.error(`not found: ${input}`);
  process.exit(1);
}

/** Column occupancy, so we can split a sheet on its real gaps. */
async function columnGaps(img, width, height) {
  const { data } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const occupied = new Array(width).fill(false);
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      if (data[(y * width + x) * 4 + 3] > 24) { occupied[x] = true; break; }
    }
  }
  const runs = [];
  let start = null;
  for (let x = 0; x < width; x++) {
    if (occupied[x] && start === null) start = x;
    if ((!occupied[x] || x === width - 1) && start !== null) {
      runs.push([start, x]);
      start = null;
    }
  }
  return runs;
}

const src = sharp(input);
const meta = await src.metadata();
console.log(`input      : ${meta.width}x${meta.height}  alpha=${meta.hasAlpha ? 'yes' : 'NO'}`);

if (!meta.hasAlpha) {
  console.warn('warning    : no alpha channel — the figure will carry its background');
}

let pipeline = sharp(input);

if (equal) {
  // Straight equal division. Use this when the sheet has no alpha, since there
  // are no transparent gaps to cut on.
  const [want, total] = equal.split(',').map(Number);
  const w = Math.floor(meta.width / total);
  const left = w * (want - 1);
  console.log(`slicing    : equal thirds — piece ${want} of ${total}, columns ${left}-${left + w}`);
  pipeline = pipeline.extract({ left, top: 0, width: w, height: meta.height });
} else if (slice) {
  const [want, total] = slice.split(',').map(Number);
  const runs = await columnGaps(sharp(input), meta.width, meta.height);
  console.log(`figures    : found ${runs.length} on the sheet (asked for ${total})`);
  const pick = runs[want - 1];
  if (!pick) {
    console.error(`cannot take figure ${want}; only ${runs.length} detected`);
    process.exit(1);
  }
  const pad = 8;
  const left = Math.max(0, pick[0] - pad);
  const right = Math.min(meta.width, pick[1] + pad);
  console.log(`slicing    : figure ${want} of ${runs.length}, columns ${left}-${right}`);
  pipeline = pipeline.extract({ left, top: 0, width: right - left, height: meta.height });
}

const outDir = path.join('public', 'hero');
mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${name}.webp`);

const buf = await pipeline
  .trim({ threshold: 1 })
  .resize({ height: TARGET_H, fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 86, effort: 6 })
  .toBuffer();

const out = await sharp(buf).metadata();
const { size } = await sharp(buf).toFile(outPath);

console.log(`\nwrote      : ${outPath}`);
console.log(`dimensions : ${out.width}x${out.height}`);
console.log(`size       : ${(size / 1024).toFixed(0)} KB`);
if (out.height < 1400) {
  console.log(`note       : under 1400px tall — it will look soft on a retina display`);
}
console.log(`\nPaste into src/config.ts under HERO_SCENE:\n`);
console.log(`    figure: {`);
console.log(`      src: '/hero/${name}.webp',`);
console.log(`      alt: 'Illustrated figure overlooking the skyline',`);
console.log(`      left: 55, bottom: 4, height: 62, depth: 0.45,`);
console.log(`    },`);
