/**
 * The guessing half of the "spot the ring" puzzle.
 *
 * Payments travel along their lines as dots; the visitor picks an account. A
 * wrong pick explains itself by lighting up that account's own payments, a
 * right one lights the whole loop. The clock only runs while the puzzle is on
 * screen, so the time quoted at the end is time actually spent looking.
 */
import {
  ACCOUNTS, PAYMENTS, RING, RING_START, VIEW,
  arrowOf, curveFor, paidBy, pathOf, paysTo, pointOn,
  type Curve, type Point,
} from '../data/ring';

const SPEED = 62; // units per second
const REACH = 58; // how far from an account a tap still counts as picking it

function whyNot(n: number): string {
  const into = paidBy(n).length;
  const out = paysTo(n).length;
  if (!into && out > 2) return 'This one only pays out, to several people. That is what payroll looks like. Try another.';
  if (!out && into > 2) return 'Money only comes in here. That is what a shop looks like. Try another.';
  if (!into) return 'This one only sends money. An ordinary customer. Try another.';
  if (!out) return 'Money arrives here and stays. Nothing unusual. Try another.';
  return 'Money passes through here, but it never comes back. Follow it further.';
}

export function initRingGame(root: HTMLElement): void {
  const svg = root.querySelector<SVGSVGElement>('.ring-net')!;
  const say = root.querySelector<HTMLElement>('[data-say]')!;
  const reveal = root.querySelector<HTMLButtonElement>('[data-reveal]')!;
  const again = root.querySelector<HTMLButtonElement>('[data-again]')!;
  const accounts = Array.from(root.querySelectorAll<SVGGElement>('.acct'));
  const lines = Array.from(root.querySelectorAll<SVGGElement>('.pay'));
  const dotLayer = root.querySelector<SVGGElement>('.ring-dots')!;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = say.textContent!.trim();

  let points: Point[] = ACCOUNTS.map((p) => p);
  let curves: Curve[] = [];
  let lengths: number[] = [];
  let solved = false;
  let guesses = 0;
  let round = 0;
  let watched = 0; // ms on screen this round
  let whyTimer = 0;

  /* ---- drawing ---- */
  const dots = still ? [] : PAYMENTS.map(() => {
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '3.4');
    dotLayer.append(dot);
    return dot;
  });
  const phase = PAYMENTS.map((_, i) => (i * 0.37) % 1);

  function layout(): void {
    curves = PAYMENTS.map((p, i) => curveFor(points, p, i));
    lengths = curves.map(({ a, b }) => Math.hypot(b[0] - a[0], b[1] - a[1]));
    lines.forEach((g, i) => {
      g.children[0]!.setAttribute('d', pathOf(curves[i]!));
      g.children[1]!.setAttribute('transform', arrowOf(curves[i]!));
    });
    accounts.forEach((g, i) => g.setAttribute('transform', `translate(${points[i]![0]} ${points[i]![1]})`));
  }

  let last = 0;
  let raf = 0;
  function frame(now: number): void {
    const passed = Math.max(0, now - last);
    const dt = Math.min(passed, 60); // a slow frame must not make the dots jump
    last = now;
    if (!solved) watched += passed;
    dots.forEach((dot, i) => {
      phase[i] = (phase[i]! + (SPEED * dt) / 1000 / lengths[i]!) % 1;
      const t = phase[i]!;
      const [x, y] = pointOn(curves[i]!, t);
      dot.setAttribute('cx', x.toFixed(1));
      dot.setAttribute('cy', y.toFixed(1));
      const edge = Math.min(1, t * 8, (1 - t) * 8);
      dot.style.opacity = String(solved && i < RING_START ? edge * 0.15 : edge);
    });
    raf = requestAnimationFrame(frame);
  }
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };

  /* ---- guessing ---- */
  function clearWhy(): void {
    window.clearTimeout(whyTimer);
    lines.forEach((g) => g.classList.remove('is-why'));
  }

  function solve(byVisitor: boolean): void {
    solved = true;
    clearWhy();
    root.classList.add('is-solved');
    RING.forEach((n, i) => {
      const light = () => {
        accounts[n]!.classList.add('in-ring');
        lines[RING_START + i]!.classList.add('in-ring');
      };
      if (still) light();
      else window.setTimeout(() => solved && light(), i * 170);
    });
    const seconds = Math.max(1, Math.round(watched / 1000));
    const lead = byVisitor
      ? `Found it${still ? '' : ` in ${seconds} second${seconds === 1 ? '' : 's'}`}. The money leaves, passes through four accounts and comes back.`
      : 'Here it is. The money leaves, passes through four accounts and comes back.';
    say.textContent = `${lead} AML-GNN looks for this across 5 million transactions.`;
    reveal.hidden = true;
    again.hidden = false;
  }

  function guess(n: number): void {
    if (solved) return;
    clearWhy();
    if ((RING as readonly number[]).includes(n)) return solve(true);
    guesses += 1;
    accounts[n]!.classList.add('is-wrong');
    PAYMENTS.forEach(([a, b], i) => lines[i]!.classList.toggle('is-why', a === n || b === n));
    whyTimer = window.setTimeout(clearWhy, 2600);
    say.textContent = guesses === 3
      ? `Hint: in a ring, money ends up back where it started. Look on the ${side()}.`
      : whyNot(n);
  }

  function side(): string {
    const x = RING.reduce((sum, n) => sum + points[n]![0], 0) / RING.length;
    return x > VIEW.w / 2 ? 'right' : 'left';
  }

  /* Whichever account is nearest counts, so small screens stay playable. */
  function nearest(e: PointerEvent | MouseEvent): number {
    const m = svg.getScreenCTM();
    if (!m) return -1;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    let best = -1;
    let gap = REACH;
    points.forEach(([x, y], i) => {
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < gap) { gap = d; best = i; }
    });
    return best;
  }

  svg.addEventListener('click', (e) => { const n = nearest(e); if (n >= 0) guess(n); });
  svg.addEventListener('pointermove', (e) => {
    const n = solved || e.pointerType === 'touch' ? -1 : nearest(e);
    accounts.forEach((g, i) => g.classList.toggle('is-near', i === n));
  });
  svg.addEventListener('pointerleave', () => accounts.forEach((g) => g.classList.remove('is-near')));

  /* One tab stop for the whole network; arrows walk through the accounts. */
  accounts.forEach((g, i) => {
    g.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) {
        e.preventDefault();
        const next = (i + step + accounts.length) % accounts.length;
        g.setAttribute('tabindex', '-1');
        accounts[next]!.setAttribute('tabindex', '0');
        accounts[next]!.focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        guess(i);
      }
    });
  });

  reveal.addEventListener('click', () => { solve(false); again.focus({ preventScroll: true }); });
  again.addEventListener('click', () => {
    round += 1;
    solved = false;
    guesses = 0;
    watched = 0;
    root.classList.remove('is-solved');
    accounts.forEach((g) => g.classList.remove('in-ring', 'is-wrong'));
    lines.forEach((g) => g.classList.remove('in-ring'));
    // Mirroring the map is enough to make it a fresh puzzle.
    const flipX = round % 2 === 1;
    const flipY = round % 4 > 1;
    points = ACCOUNTS.map(([x, y]): Point => [flipX ? VIEW.w - x : x, flipY ? VIEW.h - y : y]);
    layout();
    say.textContent = intro;
    again.hidden = true;
    reveal.hidden = false;
    reveal.focus({ preventScroll: true });
  });

  layout();
  if (!still) {
    let onScreen = false;
    const sync = () => (onScreen && !document.hidden ? run() : halt());
    new IntersectionObserver(([entry]) => { onScreen = entry!.isIntersecting; sync(); }, { threshold: 0.35 }).observe(root);
    document.addEventListener('visibilitychange', sync);
  }
}
