'use client';
import Link from 'next/link';
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { BRANDS, CATS, COLORS, MATS, Product } from '@/lib/catalog-meta';
import { useSettings } from '@/lib/settings';
import { S } from '@/lib/shop-i18n';
import { useViewer } from '@/lib/viewer';
import { useWishlist } from '@/lib/wishlist';
import { useRouter } from 'next/navigation';
import { addAndOpen, cartAdd } from '@/lib/cart';
import ProductArt from './ProductArt';
import ProductCard from './ProductCard';
import SI from './SI';

export default function ProductView({ p, related }: { p: Product; related: Product[] }) {
  const { lang, t, money } = useSettings();
  const router = useRouter();
  const s = S[lang];
  const v = useViewer();
  const wl = useWishlist();
  const [color, setColor] = useState(p.color);
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'d' | 's' | 'v'>('d');
  const [bar, setBar] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);

  const name = lang === 'ar' ? p.nameAr : p.nameEn;
  const out = p.stock === 0;
  const wholesale = v === 'approved' && !p.quoteOnly;
  const tierIdx = wholesale ? p.tiers.reduce((acc, tr, i) => (qty >= tr.min ? i : acc), 0) : -1;
  const unit = wholesale ? p.tiers[tierIdx].price : p.retail;
  const saving = wholesale ? (p.retail - unit) * qty : 0;
  const maxQ = Math.max(1, p.stock);

  useEffect(() => {
    const el = addRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const zoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--zx', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--zy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const add = (e: React.MouseEvent<HTMLButtonElement>) => addAndOpen(e.currentTarget, p.id, qty, color);
  const cn = (i: number) => (lang === 'ar' ? COLORS[i].ar : COLORS[i].en);
  const stockLabel = out ? s.out : p.stock < 10 ? s.low : s.inStock;

  return (
    <>
      <div className="wrap">
        <div className="crumb pcr">
          <Link href="/">{s.home}</Link><span>/</span><Link href="/shop">{s.shop}</Link><span>/</span>
          <Link href={`/shop?cat=${CATS[p.cat].slug}`}>{t.cats[p.cat]}</Link><span>/</span><span>{name}</span>
        </div>
        <div className="pdp">
          <div className="gal">
            <div className="th">
              {[0, 1, 2, 3].map(i => (
                <button key={i} className={view === i ? 'on' : ''} onClick={() => setView(i)} aria-label={`${i + 1}`}><ProductArt p={p} color={color} view={i} /></button>
              ))}
            </div>
            <div className="stage" onMouseMove={zoom}><ProductArt p={p} color={color} view={view} />
              <div className="bdg">{p.isNew && <b>{s.newB}</b>}{p.old && <b className="of">{s.offB}</b>}{p.best && <b>{s.bestB}</b>}</div>
            </div>
          </div>

          <div className="buy">
            <span className="br">{BRANDS[p.brand]}</span>
            <h1>{name}</h1>
            <div className="sku">{s.sku}: {p.sku}</div>

            {v === 'guest' && <div className="ban">{s.gBan} <Link className="link" href="/wholesale/register">{s.applyW}</Link></div>}
            {v === 'pending' && <div className="ban">{s.pBan}</div>}
            {v === 'approved' && <div className="ban">{s.aBan}</div>}

            <div className="bp">
              {p.quoteOnly ? <span className="poR">{s.poR}</span> : (
                <>
                  <b key={unit} className="tick">{money(unit)}</b><small>{s.unit}</small>
                  {wholesale ? <s>{money(p.retail)}</s> : p.old && <s>{money(p.old)}</s>}
                </>
              )}
            </div>

            {wholesale && (
              <div className="tt" aria-label={s.tiers}>
                {p.tiers.map((tr, i) => (
                  <div key={tr.min} className={i === tierIdx ? 'on' : ''}>
                    <span>{tr.min}{i === p.tiers.length - 1 ? '+' : `–${p.tiers[i + 1].min - 1}`}</span><span>{money(tr.price)} / {s.unit.replace(/^\w+ /, '')}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="opt2"><span>{s.color}: <b>{cn(color)}</b></span>
              <div className="sw">
                {COLORS.map((c, i) => <button key={c.en} className={color === i ? 'on' : ''} style={{ '--c': c.hex } as CSSProperties} onClick={() => setColor(i)} aria-label={cn(i)} aria-pressed={color === i} />)}
              </div>
            </div>

            <div className="stkw"><div className="stk"><i style={{ width: `${Math.min(100, p.stock / 5)}%` }} /></div><small className={out ? 'o' : ''}>{stockLabel}</small></div>

            {!p.quoteOnly && (
              <div className="qrow">
                <div className="qs">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1 || out} aria-label={s.minus}><SI n="minus" /></button>
                  <output key={qty} className="tick">{qty}</output>
                  <button onClick={() => setQty(q => Math.min(maxQ, q + 1))} disabled={qty >= maxQ || out} aria-label={s.plus}><SI n="plus" /></button>
                </div>
                <div className="tot2"><small>{s.total}</small><b key={unit * qty} className="tick">{money(unit * qty)}</b>{saving > 0 && <em>{s.save} {money(saving)}</em>}</div>
              </div>
            )}

            <div className="acts2">
              {!p.quoteOnly && <button ref={addRef} className="btn btn-p" disabled={out} onClick={add}>{s.add}</button>}
              {!p.quoteOnly && <button className="btn btn-o" disabled={out} onClick={() => { cartAdd(p.id, qty, color); router.push('/shop/checkout'); }}>{s.buy}</button>}
              {(p.quoteOnly || wholesale) && <Link className={`btn ${p.quoteOnly ? 'btn-p' : 'btn-o'}`} href="/account/quotes">{s.quote}</Link>}
              <button className={`heart inl${wl.has(p.id) ? ' on' : ''}`} onClick={() => wl.toggle(p.id)} aria-label={s.wish} aria-pressed={wl.has(p.id)}><SI n="heart" /></button>
            </div>
            <div className="dl"><SI n="truck" /><span>{s.delivT}</span></div>
          </div>
        </div>

        <div className="tabs" role="tablist">
          {([['d', s.desc], ['s', s.spec], ['v', s.deliv]] as const).map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
        </div>
        <div className="tp" key={tab}>
          {tab === 'd' && <p>{s.descT}</p>}
          {tab === 's' && (
            <div className="spec">
              {([[s.sku, p.sku], [s.brand, BRANDS[p.brand]], [s.cat, t.cats[p.cat]], [s.mat, lang === 'ar' ? MATS[p.mat][1] : MATS[p.mat][0]], [s.dims, p.dims], [s.color, cn(p.color)]] as const).map(([k, val]) => <div key={k}><span>{k}</span><b>{val}</b></div>)}
            </div>
          )}
          {tab === 'v' && <p>{s.delivT}</p>}
        </div>

        <section className="rel"><div className="head"><h2>{s.related}</h2></div>
          <div className="pgrid grid">{related.map(r => <ProductCard key={r.id} p={r} />)}</div>
        </section>
      </div>

      <div className={`sbar${bar ? ' show' : ''}`}>
        <div><b>{p.quoteOnly ? s.poR : money(unit)}</b><small>{name}</small></div>
        {p.quoteOnly
          ? <Link className="btn btn-p" href="/account/quotes">{s.quote}</Link>
          : <button className="btn btn-p" disabled={out} onClick={add}>{s.add}</button>}
      </div>
    </>
  );
}
