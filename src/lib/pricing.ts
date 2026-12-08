// SERVER-SIDE pricing. The browser never calculates final prices: it sends ids/quantities and gets totals back.
// DEMO: `viewer` comes from the design-preview switch. In production derive it from the authenticated session
// (wholesale status is checked by the backend, and wholesale prices are never sent to anyone else).
import { getById } from './catalog';
import { CFG } from './store-config';
import type { CartReq, Priced, PricedLine } from './cart-types';

const r2 = (n: number) => Math.round(n * 100) / 100;

export function priceCart(req: CartReq): Priced {
  const approved = req.viewer === 'approved';
  const lines: PricedLine[] = [];
  for (const it of (req.items ?? []).slice(0, 100)) {
    const p = getById(Number(it.id));
    if (!p || p.quoteOnly) continue;
    const want = Math.max(1, Math.floor(Number(it.qty)) || 1);
    const unavailable = p.stock === 0;
    const qty = unavailable ? want : Math.min(want, p.stock);
    const tierIdx = approved ? p.tiers.reduce((a, tr, i) => (qty >= tr.min ? i : a), 0) : -1;
    const unit = approved ? p.tiers[tierIdx].price : p.retail;
    const nt = approved && tierIdx < p.tiers.length - 1 ? p.tiers[tierIdx + 1] : undefined;
    lines.push({
      id: p.id, color: Math.max(0, Math.min(5, Number(it.color) || 0)), qty, unit, retail: p.retail, tierIdx,
      line: unavailable ? 0 : r2(unit * qty), capped: !unavailable && qty < want, unavailable, product: p,
      next: nt ? { need: nt.min - qty, price: nt.price } : undefined,
    });
  }
  const ok = lines.filter(l => !l.unavailable);
  const subtotal = r2(ok.reduce((a, l) => a + l.line, 0));
  const coupon = (req.coupon ?? '').trim().toUpperCase();
  const couponOk = coupon ? coupon === CFG.coupon.code : null;
  const discount = couponOk ? r2(subtotal * CFG.coupon.rate) : 0;
  const after = r2(subtotal - discount);
  const has = ok.length > 0;
  const methods = CFG.shipping.map(m => ({ id: m.id, fee: has && !(m.free && after >= CFG.freeOver) ? m.fee : 0 }));
  const sel = methods.find(m => m.id === req.shipping) ?? methods[0];
  const total = r2(after + (has ? sel.fee : 0));
  return {
    lines, count: ok.reduce((a, l) => a + l.qty, 0), subtotal, discount, couponOk, shipping: has ? sel.fee : 0, shippingId: sel.id, methods,
    vat: CFG.pricesIncludeVat ? r2((total * CFG.vatRate) / (1 + CFG.vatRate)) : r2(total * CFG.vatRate), total,
    freeLeft: has ? Math.max(0, r2(CFG.freeOver - after)) : CFG.freeOver,
    savings: r2(ok.reduce((a, l) => a + (l.retail - l.unit) * l.qty, 0) + discount), viewer: req.viewer,
  };
}
