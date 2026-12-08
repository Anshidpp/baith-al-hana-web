'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { C } from '@/lib/cart-i18n';
import { useSettings } from '@/lib/settings';
import { getCoupon } from '@/lib/cart';
import { useCartPricing } from './useCartPricing';
import { FreeBar, Line, Totals } from './CartParts';
import SI from '../shop/SI';
import './cart-drawer.css';

// Mini cart: opens from the header cart icon, and automatically after "Add to cart".
export default function CartDrawer() {
  const { lang } = useSettings();
  const c = C[lang];
  const [open, setOpen] = useState(false);
  const { items, data } = useCartPricing({ coupon: open ? getCoupon() : '' });
  useEffect(() => {
    const o = () => setOpen(true);
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('bh-open-cart', o); window.addEventListener('keydown', k);
    return () => { window.removeEventListener('bh-open-cart', o); window.removeEventListener('keydown', k); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const close = () => setOpen(false);
  return (
    <div className={`cdr${open ? ' open' : ''}`} onClick={close} aria-hidden={!open}>
      <aside className="cdp" onClick={e => e.stopPropagation()} role="dialog" aria-label={c.cartT}>
        <div className="cdh"><strong>{c.cartT}</strong><button onClick={close} aria-label={c.close}><SI n="close" /></button></div>
        <div className="cdb">
          {items.length === 0 && <div className="cde"><SI n="bag" /><p>{c.empty}</p></div>}
          {data?.lines.map(l => <Line key={`${l.id}-${l.color}`} l={l} compact />)}
        </div>
        {data && items.length > 0 && (
          <div className="cdf">
            <FreeBar d={data} /><Totals d={data} />
            <Link className="btn btn-p" href="/shop/checkout" onClick={close}>{c.checkout}</Link>
            <Link className="btn btn-o" href="/shop/cart" onClick={close}>{c.viewCart}</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
