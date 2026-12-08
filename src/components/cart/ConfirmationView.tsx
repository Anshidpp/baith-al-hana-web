'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { C } from '@/lib/cart-i18n';
import { CFG } from '@/lib/store-config';
import { useSettings } from '@/lib/settings';
import type { Address, Priced } from '@/lib/cart-types';
import { Totals } from './CartParts';
import SI from '../shop/SI';

type Order = { orderNo: string; kind: 'order' | 'quote'; payment: string; shipping: string; address: Address; priced: Priced };
const COLS = ['#B5121B', '#E2A58E', '#710D16', '#E3D3B8', '#D62828'];

export default function ConfirmationView() {
  const { lang } = useSettings();
  const c = C[lang];
  const [o, setO] = useState<Order | null | undefined>(undefined);
  useEffect(() => { try { setO(JSON.parse(sessionStorage.getItem('bh-last-order') || 'null')); } catch { setO(null); } }, []);
  if (o === undefined) return <div className="wrap cart"><div className="sk" style={{ height: 320 }} /></div>;
  if (!o) {
    return <div className="wrap cempty"><div className="bagfx"><SI n="bag" /><i /><i /><i /></div><h1>{c.noOrder}</h1><p>{c.noOrderP}</p><Link className="btn btn-p" href="/shop">{c.browse}</Link></div>;
  }
  const q = o.kind === 'quote';
  const city = CFG.cities.find(x => x.en === o.address.city);
  const where = o.shipping === 'pickup' ? c.pickup : `${o.address.building} ${o.address.street}, ${o.address.district}, ${lang === 'ar' ? city?.ar : city?.en}`;
  return (
    <div className="wrap done">
      <div className="cf" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, background: COLS[i % 5], animationDelay: `${(i % 7) * 0.12}s`, animationDuration: `${2.4 + (i % 5) * 0.35}s`, ['--r' as string]: `${(i * 53) % 360}deg` }} />
        ))}
      </div>
      <svg className="okc" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" pathLength="1" /><path d="M24 41l11 11 21-23" pathLength="1" /></svg>
      <h1>{q ? c.cfQ : c.cfT}</h1><p className="lead2">{q ? c.cfQP : c.cfP}</p>
      <div className="ono"><span>{c.orderNo}</span><b>{o.orderNo}</b></div>
      {!q && (
        <ol className="tlo">
          {['st1', 'st2', 'st3', 'st4'].map((k, i) => <li key={k} className={i === 0 ? 'on' : ''}><i>{i === 0 ? <SI n="check" /> : i + 1}</i>{c[k]}</li>)}
        </ol>
      )}
      <div className="dcards">
        <div><span>{c.delTo}</span><b>{o.address.name}</b><p>{where}</p></div>
        <div><span>{c.payWith}</span><b>{{ online: c.ponline, cod: c.pcod, quote: c.pquote }[o.payment]}</b></div>
      </div>
      <div className="dsum"><h3>{c.itemsL} ({o.priced.count})</h3><Totals d={o.priced} /></div>
      <div className="dact"><Link className="btn btn-p" href="/shop">{c.cont}</Link><Link className="btn btn-o" href="/account/orders">{c.viewOrder}</Link></div>
    </div>
  );
}
