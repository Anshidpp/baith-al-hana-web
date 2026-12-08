'use client';
import Link from 'next/link';
import { useSettings } from '@/lib/settings';

// Placeholder data. Replace with an API call (server-side pagination) later.
const ITEMS = [1, 2, 3, 4];

export default function Products() {
  const { t, money, addToCart } = useSettings();
  return (
    <section style={{ background: 'var(--white)' }}>
      <div className="wrap">
        <div className="head"><h2>{t.featT}</h2><Link className="link" href="/shop/products">{t.allP}</Link></div>
        <div className="prods">
          {ITEMS.map(n => (
            <div className="pc" key={n}>
              <div className="ph"><span>Image</span>{n === 2 && <b className="tag">{t.sv}</b>}</div>
              <div className="pb">
                <h3><Link href={`/shop/product/sample-${n}`}>{t.pn} {n}</Link></h3>
                <div className="price">{money(25)}<small>{t.sv}</small></div>
                <button className="btn btn-p" onClick={addToCart}>{t.add}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
