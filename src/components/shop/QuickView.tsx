'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { BRANDS, Product } from '@/lib/catalog-meta';
import { useSettings } from '@/lib/settings';
import { S } from '@/lib/shop-i18n';
import { addAndOpen } from '@/lib/cart';
import ProductArt from './ProductArt';
import Price from './Price';
import SI from './SI';

export default function QuickView({ p, onClose }: { p: Product; onClose: () => void }) {
  const { lang } = useSettings();
  const s = S[lang];
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="qv" onClick={onClose} role="dialog" aria-modal="true">
      <div className="qd" onClick={e => e.stopPropagation()}>
        <button className="qx" onClick={onClose} aria-label={s.closeL}><SI n="close" /></button>
        <div className="qa2"><ProductArt p={p} /></div>
        <div className="qb">
          <span className="br">{BRANDS[p.brand]}</span>
          <h2>{lang === 'ar' ? p.nameAr : p.nameEn}</h2>
          <div className="sku">{s.sku}: {p.sku}</div>
          <Price p={p} />
          <p className="fd">{s.descT}</p>
          <div className="qbt">
            {!p.quoteOnly && <button className="btn btn-p" disabled={p.stock === 0} onClick={e => { addAndOpen(e.currentTarget, p.id, 1, p.color); onClose(); }}>{p.stock === 0 ? s.out : s.add}</button>}
            <Link className="btn btn-o" href={`/shop/product/${p.slug}`}>{s.details}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
