// "Pluck, arc and drop" add-to-cart animation.
// 1. The button flashes a green check.   2. A copy of the product picture lifts off the page.
// 3. It flies to the header cart along a curve, spinning and shrinking, leaving a sparkle trail.
// 4. On landing the cart wobbles, a ring pulses and sparks burst out (the cart count updates at this moment).
// Pure Web Animations API, no libraries. Styles for .fx / .fly2 / .atc-ok live in shop.css.

export const FLY_MS = 950;           // total flight time (lift + arc)
const LIFT = 0.18;                   // share of FLY_MS spent lifting before the flight starts

type Pt = { x: number; y: number };
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const center = (r: DOMRect): Pt => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

function fx(cls: string, at: Pt, size: number) {
  const e = document.createElement('i');
  e.className = `fx ${cls}`;
  e.style.cssText = `left:${at.x}px;top:${at.y}px;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px`;
  document.body.appendChild(e);
  return e;
}

function spark(at: Pt, dist = 16, life = 520) {
  const s = fx(Math.random() > 0.5 ? 'star' : 'dot', at, rnd(6, 12));
  const dx = rnd(-dist, dist), dy = rnd(-dist, dist);
  s.animate([
    { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
    { transform: `translate(${dx}px,${dy}px) scale(0) rotate(${rnd(-180, 180)}deg)`, opacity: 0 },
  ], { duration: life, easing: 'ease-out' }).onfinish = () => s.remove();
}

function landing(cart: Element) {
  const c = center(cart.getBoundingClientRect());
  // cart wobble
  cart.animate([
    { transform: 'scale(1) rotate(0)' }, { transform: 'scale(1.3) rotate(-14deg)' }, { transform: 'scale(.92) rotate(10deg)' },
    { transform: 'scale(1.12) rotate(-6deg)' }, { transform: 'scale(1) rotate(0)' },
  ], { duration: 560, easing: 'ease-in-out' });
  // shockwave ring
  const ring = fx('ring', c, 44);
  ring.animate([{ transform: 'scale(.3)', opacity: .9 }, { transform: 'scale(2.4)', opacity: 0 }],
    { duration: 640, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => ring.remove();
  // radial burst
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + rnd(-.2, .2), d = rnd(26, 46);
    const s = fx(i % 2 ? 'star' : 'dot', c, rnd(6, 11));
    s.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(0) rotate(160deg)`, opacity: 0 },
    ], { duration: rnd(450, 700), easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => s.remove();
  }
}

function successFlash(btn: Element) {
  btn.classList.remove('atc-ok'); void (btn as HTMLElement).offsetWidth;   // restart if clicked again
  btn.classList.add('atc-ok');
  setTimeout(() => btn.classList.remove('atc-ok'), 1200);
}

/** Runs the animation. onLand is called once, when the item reaches the cart (also called right away if there is nothing to animate). */
export function fly(from: Element, onLand: () => void) {
  let done = false;
  const land = () => { if (done) return; done = true; onLand(); };
  const cart = document.querySelector('header button[aria-label="Cart"]');
  if (!cart || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { land(); return; }

  successFlash(from);

  // find the product picture nearest to the button (main stage on product page, card art, quick-view art)
  const SRC = '.stage .art, .artw .art, .qa2 .art';
  let art: Element | null = null;
  for (let n: Element | null = from; n && !art; n = n.parentElement) art = n.querySelector(SRC);

  const a = art ? art.getBoundingClientRect() : from.getBoundingClientRect();
  const start = center(a), end = center(cart.getBoundingClientRect());
  const size = art ? Math.max(70, Math.min(150, Math.min(a.width, a.height))) : 22;

  const g = fx('fly2', start, size);
  if (art) { const c = art.cloneNode(true) as HTMLElement; c.style.transform = 'none'; g.appendChild(c); }
  else g.classList.add('plain');

  // curved path: quadratic bezier whose control point swings up and sideways
  const dx = end.x - start.x, dy = end.y - start.y, dist = Math.hypot(dx, dy);
  const ctrl: Pt = { x: start.x + dx * 0.3 + (dx >= 0 ? -1 : 1) * dist * 0.12, y: Math.min(start.y, end.y) - Math.max(90, dist * 0.35) };
  const at = (t: number): Pt => ({
    x: (1 - t) ** 2 * start.x + 2 * (1 - t) * t * ctrl.x + t * t * end.x,
    y: (1 - t) ** 2 * start.y + 2 * (1 - t) * t * ctrl.y + t * t * end.y,
  });
  const spin = (dx >= 0 ? -1 : 1) * 28, endScale = 20 / size;
  const frames: Keyframe[] = [
    { offset: 0, transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1, borderRadius: '16px' },
    { offset: LIFT, transform: 'translate(0,-8px) scale(1.14) rotate(-3deg)', opacity: 1, borderRadius: '18px' },
  ];
  const N = 28;
  for (let i = 1; i <= N; i++) {
    const t = ease(i / N), p = at(t);
    frames.push({
      offset: LIFT + (1 - LIFT) * (i / N),
      transform: `translate(${p.x - start.x}px,${p.y - start.y}px) scale(${1.14 + (endScale - 1.14) * t}) rotate(${spin * t * 3}deg)`,
      opacity: i === N ? 0.2 : 1, borderRadius: `${16 + 34 * t}px`,
    });
  }
  const anim = g.animate(frames, { duration: FLY_MS, easing: 'linear', fill: 'forwards' });

  // sparkle trail while flying
  let last = 0;
  const trail = (now: number) => {
    if (anim.playState === 'finished' || !g.isConnected) return;
    if (now - last > 32 && anim.currentTime && (anim.currentTime as number) > FLY_MS * LIFT) {
      last = now; spark(center(g.getBoundingClientRect()), 14, 480);
    }
    requestAnimationFrame(trail);
  };
  requestAnimationFrame(trail);

  const finish = () => { g.remove(); land(); landing(cart); };
  anim.onfinish = finish;
  setTimeout(() => { if (g.isConnected) finish(); }, FLY_MS + 200);   // safety net if the tab was throttled
}
