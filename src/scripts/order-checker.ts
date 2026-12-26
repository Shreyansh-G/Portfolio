/** Mirrors the reason encoder in rtl/risk_controller.sv: first failure wins. */
export const LIMITS = { qty: 100, price: 1000, position: 250 } as const;

export interface Order { sell: boolean; qty: number; price: number; kill: boolean }

export function check(o: Order, position: number): { reason: number; position: number } {
  const next = position + (o.sell ? -o.qty : o.qty);
  let reason = 0;
  if (o.kill) reason = 1;
  else if (o.qty === 0) reason = 2;
  else if (o.qty > LIMITS.qty) reason = 3;
  else if (o.price === 0 || o.price > LIMITS.price) reason = 4;
  else if (Math.abs(next) > LIMITS.position) reason = 5;
  return { reason, position: reason ? position : next };
}

const WHY = [
  '',
  'the kill switch is on',
  'the quantity is zero',
  'the quantity is over 100',
  'the price is outside 1 to 1000',
  'the position would pass 250',
];
const STEP = 420;

export function initOrderChecker(root: HTMLElement): void {
  const form = root.querySelector('form')!;
  const out = root.querySelector<HTMLElement>('[data-out]')!;
  const pin = root.querySelector<HTMLElement>('[data-pin]')!;
  const pos = root.querySelector<HTMLElement>('[data-pos]')!;
  const states = Array.from(root.querySelectorAll<HTMLElement>('[data-state]'));
  const button = form.querySelector('button')!;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms: number) => new Promise((done) => window.setTimeout(done, still ? 0 : ms));
  const enter = (name: string) => states.forEach((s) => s.classList.toggle('is-on', s.dataset.state === name));

  let position = 0;
  let busy = false;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true; // order_ready is low until this order is finished
    button.setAttribute('aria-disabled', 'true');
    const data = new FormData(form);
    const order: Order = {
      sell: data.get('side') === 'sell',
      qty: Number(data.get('qty')) & 0xff,
      price: Number(data.get('price')) & 0xffff,
      kill: data.has('kill'),
    };
    out.className = out.className.replace(/ ?is-(yes|no)/g, '');
    out.textContent = `${order.sell ? 'Sell' : 'Buy'} ${order.qty} at ${order.price}…`;
    enter('CHECK');
    await wait(STEP);
    const result = check(order, position);
    position = result.position;
    enter('DONE');
    out.classList.add(result.reason ? 'is-no' : 'is-yes');
    out.textContent = result.reason
      ? `Rejected, reason ${result.reason}: ${WHY[result.reason]}. The position does not move.`
      : `Accepted. The position is now ${position}.`;
    pin.style.left = `${50 + (position / LIMITS.position) * 50}%`;
    pos.textContent = `Position ${position}`;
    await wait(STEP);
    enter('IDLE');
    button.removeAttribute('aria-disabled');
    busy = false;
  });
}
