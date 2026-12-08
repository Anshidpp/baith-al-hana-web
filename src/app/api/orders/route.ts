import { NextResponse } from 'next/server';
import { priceCart } from '@/lib/pricing';
import { validateAddress } from '@/lib/validate';
import { CFG } from '@/lib/store-config';

// SAMPLE endpoint: validates, re-prices on the server and returns an order number. It does not store anything yet.
export async function POST(req: Request) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_request' }, { status: 400 }); }
  const errors = validateAddress(b.address ?? {}, b.shipping);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  const pay = CFG.payment.find(p => p.id === b.payment && p.enabled);
  if (!pay || (pay.wholesaleOnly && b.viewer !== 'approved')) return NextResponse.json({ error: 'payment' }, { status: 422 });
  const priced = priceCart({ items: b.items, viewer: b.viewer, coupon: b.coupon, shipping: b.shipping });
  if (!priced.lines.some(l => !l.unavailable)) return NextResponse.json({ error: 'empty' }, { status: 422 });
  const orderNo = `BH-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, '0')}`;
  return NextResponse.json({ orderNo, kind: pay.id === 'quote' ? 'quote' : 'order', payment: pay.id, shipping: priced.shippingId, address: b.address, priced, createdAt: new Date().toISOString() });
}
