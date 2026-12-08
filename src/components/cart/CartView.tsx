'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CATS } from '@/lib/catalog-meta';
import { C } from '@/lib/cart-i18n';
import { getCoupon, setCoupon, useMounted } from '@/lib/cart';
import { useSettings } from '@/lib/settings';
import { useCartPricing } from './useCartPricing';
import { FreeBar, Line, Totals } from './CartParts';
import SI from '../shop/SI';

export default function CartView() {
  const { lang, t } = useSettings();
  const c = C[lang];
  const mounted = useMounted();
  const [coupon, setCouponS] = useState('');
  const [draft, setDraft] = useState('');
  useEffect(() => { const g = getCoupon(); setCouponS(g); setDraft(g); }, []);
  const { items, data, loading, err, retry } = useCartPricing({ coupon });

  if (!mounted) return <div className="wrap cart"><div className="sk" style={{ height: 320 }} /></div>;

  if (!items.length) {
    return (
      <div className="wrap cempty">
        <div className="bagfx"><SI n="bag" /><i /><i /><i /></div>
        <h1>{c.empty}</h1><p>{c.emptyP}</p>
        <div className="cchips">
          {CATS.map((k, i) => <Link key={k.slug} href={`/shop?cat=${k.slug}`}><SI n={k.icon} />{t.cats[i]}</Link>)}
        </div>
        <Link className="btn btn-p" href="/shop">{c.browse}</Link>
      </div>
    );
  }

  const applyCode = () => { setCoupon(draft.trim()); setCouponS(draft.trim()); };
  return (
    <div className="wrap cart">
      <div className="chead">
        <h1>{c.cartT}</h1><span className="cnum">{data?.count ?? items.length} {c.items}</span>
      </div>
      {err && <div className="ban">{c.loadErr} <button className="link" onClick={retry}>{c.retry}</button></div>}
      <div className="cgrid">
        <div className={`clist${loading ? ' busy' : ''}`}>
          {data ? data.lines.map(l => <Line key={`${l.id}-${l.color}`} l={l} />) : items.map(i => <div key={`${i.id}-${i.color}`} className="sk" style={{ height: 132 }} />)}
          <Link className="link back" href="/shop"><SI n="chevL" className="flip" />{c.cont}</Link>
        </div>
        <aside className="csum">
          {data && <FreeBar d={data} />}
          {data?.viewer === 'approved' && <div className="whb"><SI n="shield" />{c.whT}</div>}
          <div className="promo2">
            <label>{c.promo}</label>
            <div><input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && applyCode()} placeholder="SAMPLE10" /><button className="btn btn-o" onClick={applyCode}>{c.apply}</button></div>
            {coupon && data && <small className={data.couponOk ? 'ok' : 'bad'}>{data.couponOk ? c.promoOk : c.promoBad}</small>}
          </div>
          {data && <Totals d={data} />}
          <Link className="btn btn-p cobtn" href="/shop/checkout">{c.checkout}</Link>
        </aside>
      </div>
    </div>
  );
}
