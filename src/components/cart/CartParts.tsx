'use client';
import Link from 'next/link';
import { useState } from 'react';
import { COLORS } from '@/lib/catalog-meta';
import { CFG } from '@/lib/store-config';
import { C, fmt } from '@/lib/cart-i18n';
import { cartRemove, cartSet } from '@/lib/cart';
import { useSettings } from '@/lib/settings';
import type { Priced, PricedLine } from '@/lib/cart-types';
import ProductArt from '../shop/ProductArt';
import SI from '../shop/SI';

/** Truck that drives along a progress bar towards free delivery. */
export function FreeBar({ d }: { d: Priced }) {
  const { lang, money } = useSettings();
  const c = C[lang];
  const pct = Math.max(4, Math.min(100, (1 - d.freeLeft / CFG.freeOver) * 100));
  const done = d.freeLeft === 0;
  return (
    <div className={`fbar${done ? ' done' : ''}`}>
      <p>{done ? c.freeDone : fmt(c.freeLeft, { x: money(d.freeLeft) })}</p>
      <div className="trk"><i style={{ width: `${pct}%` }} /><span style={{ insetInlineStart: `${pct}%` }}><SI n="truck" /></span></div>
    </div>
  );
}

export function Totals({ d }: { d: Priced }) {
  const { lang, money } = useSettings();
  const c = C[lang];
  return (
    <div className="tots">
      <div><span>{c.sub}</span><b>{money(d.subtotal)}</b></div>
      {d.discount > 0 && <div className="g"><span>{c.disc}</span><b>− {money(d.discount)}</b></div>}
      <div><span>{c.ship}</span><b>{d.shipping === 0 ? c.free : money(d.shipping)}</b></div>
      <div className="gt"><span>{c.tot}</span><b key={d.total} className="tick">{money(d.total)}</b></div>
      <small>{c.vat}: {money(d.vat)}</small>
      {d.savings > 0 && <em className="sv">{c.saved} {money(d.savings)}</em>}
    </div>
  );
}

export function Line({ l, compact }: { l: PricedLine; compact?: boolean }) {
  const { lang, money } = useSettings();
  const c = C[lang];
  const [gone, setGone] = useState(false);
  const p = l.product;
  const name = lang === 'ar' ? p.nameAr : p.nameEn;
  const col = lang === 'ar' ? COLORS[l.color].ar : COLORS[l.color].en;
  const remove = () => { setGone(true); setTimeout(() => cartRemove(l.id, l.color), 320); };
  return (
    <div className={`cl${gone ? ' rm' : ''}${l.unavailable ? ' na' : ''}${compact ? ' sm' : ''}`}>
      <Link href={`/shop/product/${p.slug}`} className="clt"><ProductArt p={p} color={l.color} /></Link>
      <div className="clb">
        <Link href={`/shop/product/${p.slug}`} className="cln">{name}</Link>
        <span className="clc"><i style={{ '--c': COLORS[l.color].hex } as React.CSSProperties} />{col}</span>
        {l.unavailable ? <span className="warn">{c.unav}</span> : (
          <>
            <span className="clu">{money(l.unit)} {c.each}{l.tierIdx >= 0 && <em>{c.tier} {l.tierIdx + 1}</em>}</span>
            {l.capped && <span className="warn">{fmt(c.cap, { n: p.stock })}</span>}
            {l.next && !compact && <span className="nudge"><SI n="tag" />{fmt(c.nudge, { n: l.next.need, p: money(l.next.price) })}</span>}
          </>
        )}
        <div className="clr">
          <div className="qs sm">
            <button onClick={() => cartSet(l.id, l.color, l.qty - 1)} disabled={l.qty <= 1} aria-label="−"><SI n="minus" /></button>
            <output key={l.qty} className="tick">{l.qty}</output>
            <button onClick={() => cartSet(l.id, l.color, l.qty + 1)} disabled={l.qty >= p.stock} aria-label="+"><SI n="plus" /></button>
          </div>
          <b className="clp">{money(l.line)}</b>
          <button className="rmv" onClick={remove} aria-label={c.remove} title={c.remove}><SI n="close" /></button>
        </div>
      </div>
    </div>
  );
}
