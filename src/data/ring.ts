/**
 * The toy payment network behind the "spot the ring" puzzle.
 *
 * Seventeen made-up accounts. Exactly one set of payments leads back to where
 * it started; everything else is ordinary life: a payroll that only pays out, a
 * shop that only takes money in, and people passing money along. The positions
 * came from a search that keeps accounts at least 97 units apart and never runs
 * a payment line close to an account it does not belong to.
 */
export const VIEW = { w: 680, h: 470 } as const;

export type Point = readonly [x: number, y: number];
export type Payment = readonly [from: number, to: number];

export const ACCOUNTS: readonly Point[] = [
  [398, 314], [139, 226], [394, 104], [247, 61], [230, 162], [180, 357],
  [59, 283], [367, 201], [264, 418], [550, 88], [483, 173], [618, 420],
  [554, 239], [503, 341], [114, 78], [279, 319], [366, 420],
];

export const RING = [9, 10, 11, 12, 13] as const;

const ORDINARY: readonly Payment[] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 10], [2, 5], [6, 5], [7, 5],
  [13, 5], [15, 5], [3, 9], [4, 14], [14, 15], [15, 8], [8, 16], [11, 16],
];

export const PAYMENTS: readonly Payment[] = [
  ...ORDINARY,
  ...RING.map((a, i): Payment => [a, RING[(i + 1) % RING.length]!]),
];

/** Index of the first ring payment; the ring's five are the tail of the list. */
export const RING_START = ORDINARY.length;

const RADIUS = 11;

export interface Curve { a: Point; c: Point; b: Point }

/** A gently bent line between two accounts, stopping short of both circles. */
export function curveFor(points: readonly Point[], [from, to]: Payment, i: number): Curve {
  const p = points[from]!;
  const q = points[to]!;
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const len = Math.hypot(dx, dy) || 1;
  const bend = (i % 2 ? 0.1 : -0.1) * len;
  const c: Point = [(p[0] + q[0]) / 2 - (dy / len) * bend, (p[1] + q[1]) / 2 + (dx / len) * bend];
  const pull = (end: Point, gap: number): Point => {
    const d = Math.hypot(c[0] - end[0], c[1] - end[1]) || 1;
    return [end[0] + ((c[0] - end[0]) / d) * gap, end[1] + ((c[1] - end[1]) / d) * gap];
  };
  return { a: pull(p, RADIUS), c, b: pull(q, RADIUS + 3) };
}

export function pointOn({ a, c, b }: Curve, t: number): Point {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
}

const f = (n: number) => n.toFixed(1);

export const pathOf = ({ a, c, b }: Curve): string =>
  `M${f(a[0])} ${f(a[1])}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}`;

/** Places the small arrowhead just past the middle of a payment. */
export function arrowOf(curve: Curve): string {
  const [x, y] = pointOn(curve, 0.56);
  const [x2, y2] = pointOn(curve, 0.6);
  return `translate(${f(x)} ${f(y)}) rotate(${f((Math.atan2(y2 - y, x2 - x) * 180) / Math.PI)})`;
}

export const paysTo = (n: number) => PAYMENTS.filter(([a]) => a === n).map(([, b]) => b);
export const paidBy = (n: number) => PAYMENTS.filter(([, b]) => b === n).map(([a]) => a);

/** Read out for each account, so the puzzle can be solved without seeing it. */
export function describe(n: number): string {
  const list = (xs: number[]) => xs.map((x) => x + 1).join(', ');
  const from = paidBy(n);
  const to = paysTo(n);
  return `Account ${n + 1}. ${from.length ? `Paid by ${list(from)}. ` : 'Paid by nobody. '}${to.length ? `Pays ${list(to)}.` : 'Pays nobody.'}`;
}
