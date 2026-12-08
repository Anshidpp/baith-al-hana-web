'use client';
import Link from 'next/link';
import { MouseEvent } from 'react';
import { COLORS, BRANDS, Product } from '@/lib/catalog-meta';
import { useSettings } from '@/lib/settings';
import { S } from '@/lib/shop-i18n';
import { useWishlist } from '@/lib/wishlist';
import { addAndOpen } from '@/lib/cart';
import ProductArt from './ProductArt';
import Price from './Price';
import SI from './SI';

export default function ProductCard({ p, onQuick, feat }: { p: Product; onQuick?: (p: Product) => void; feat?: boolean }) {
  const { lang } = useSettings();
  const s = S[lang];
  const wl = useWishlist();
  const name = lang === 'ar' ? p.nameAr : p.nameEn;
  const out = p.stock === 0;
  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
  };
  const reset = (e: MouseEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  return (
    <article className={`sp${feat ? ' feat' : ''}`}>
      <div className="artw" onMouseMove={tilt} onMouseLeave={reset}>
        <Link href={`/shop/product/${p.slug}`} aria-label={name}><ProductArt p={p} /></Link>
        <div className="bdg">
          {p.isNew && <b>{s.newB}</b>}{p.old && <b className="of">{s.offB}</b>}{p.best && <b>{s.bestB}</b>}{out && <b className="ou">{s.out}</b>}
        </div>
        <button className={`heart${wl.has(p.id) ? ' on' : ''}`} onClick={() => wl.toggle(p.id)} aria-label={s.wish} aria-pressed={wl.has(p.id)}><SI n="heart" /></button>
        {onQuick && <div className="qa"><button onClick={() => onQuick(p)}><SI n="eye" />{s.quick}</button></div>}
      </div>
      <div className="sb">
        <span className="br">{BRANDS[p.brand]}</span>
        <h3><Link href={`/shop/product/${p.slug}`}>{name}</Link></h3>
        {feat && <p className="fd">{s.descT}</p>}
        <span className="clr"><i style={{ '--c': COLORS[p.color].hex } as React.CSSProperties} />{lang === 'ar' ? COLORS[p.color].ar : COLORS[p.color].en}</span>
        <Price p={p} />
        {p.quoteOnly
          ? <Link className="btn btn-o" href="/account/quotes">{s.quote}</Link>
          : <button className="btn btn-p" disabled={out} onClick={e => addAndOpen(e.currentTarget, p.id, 1, p.color)}>{out ? s.out : s.add}</button>}
      </div>
    </article>
  );
}
