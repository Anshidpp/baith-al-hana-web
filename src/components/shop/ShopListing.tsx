'use client';
import Link from 'next/link';
import { ReactNode, useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useSettings } from '@/lib/settings';
import { S } from '@/lib/shop-i18n';
import { BRANDS, CATS, COLORS, Params, Product, Result } from '@/lib/catalog-meta';
import ProductCard from './ProductCard';
import QuickView from './QuickView';
import SI from './SI';

function CountUp({ n }: { n: number }) {
  const [v, setV] = useState(n);
  const from = useRef(n);
  useEffect(() => {
    const a = from.current, t0 = performance.now();
    let id = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 600);
      setV(Math.round(a + (n - a) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) id = requestAnimationFrame(step); else from.current = n;
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [n]);
  return <>{v.toLocaleString()}</>;
}

export default function ShopListing({ result, params }: { result: Result; params: Params }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const { t, lang } = useSettings();
  const s = S[lang];
  const [open, setOpen] = useState(false);
  const [qv, setQv] = useState<Product | null>(null);
  const [q, setQ] = useState(params.q ?? '');
  const view = params.view === 'mos' || params.view === 'lst' ? params.view : 'grid';

  const go = (patch: Record<string, string | undefined>) => {
    const u = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v) u.set(k, v); });
    Object.entries(patch).forEach(([k, v]) => { if (v === undefined || v === '') u.delete(k); else u.set(k, v); });
    if (!('page' in patch)) u.delete('page');
    const qs = u.toString();
    start(() => router.push(`/shop${qs ? `?${qs}` : ''}`, { scroll: false }));
  };

  useEffect(() => { setQ(params.q ?? ''); }, [params.q]);
  useEffect(() => {
    if (q === (params.q ?? '')) return;
    const id = setTimeout(() => go({ q: q || undefined }), 350);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const chips: { label: string; clear: Record<string, undefined> }[] = [];
  if (params.cat) chips.push({ label: String(t.cats[CATS.findIndex(c => c.slug === params.cat)] ?? params.cat), clear: { cat: undefined } });
  if (params.min || params.max) chips.push({ label: `${params.min ?? 0} – ${params.max ?? '∞'} SAR`, clear: { min: undefined, max: undefined } as never });
  if (params.stock) chips.push({ label: s.fAvail, clear: { stock: undefined } });
  if (params.offer) chips.push({ label: s.fOffer, clear: { offer: undefined } });
  if (params.brand) chips.push({ label: BRANDS[Number(params.brand)] ?? '', clear: { brand: undefined } });
  if (params.color) chips.push({ label: String(lang === 'ar' ? COLORS[Number(params.color)]?.ar : COLORS[Number(params.color)]?.en), clear: { color: undefined } });
  const clearAll = () => go({ cat: undefined, q: undefined, min: undefined, max: undefined, stock: undefined, offer: undefined, brand: undefined, color: undefined });

  const pageNums: (number | '…')[] = [];
  for (let i = 1; i <= result.pages; i++) {
    if (i === 1 || i === result.pages || Math.abs(i - result.page) <= 1) pageNums.push(i);
    else if (pageNums[pageNums.length - 1] !== '…') pageNums.push('…');
  }

  const Check = ({ on, label, patch }: { on: boolean; label: string; patch: Record<string, string | undefined> }) => (
    <button className={`opt${on ? ' on' : ''}`} onClick={() => go(patch)} aria-pressed={on}><i />{label}</button>
  );
  const Sec = ({ title, children }: { title: string; children: ReactNode }) => <div><h4>{title}</h4>{children}</div>;

  return (
    <>
      <section className="shero">
        <div className="wrap">
          <div className="crumb"><Link href="/">{s.home}</Link><span>/</span><span>{s.shop}</span></div>
          <div className="srow">
            <div>
              <h1>{s.shopT}</h1>
              <p className="cnt0"><b><CountUp n={result.total} /></b> {s.products}</p>
            </div>
            <label className="sbox"><SI n="search" /><input value={q} onChange={e => setQ(e.target.value)} placeholder={s.srch} aria-label={s.srch} />
              {q && <button onClick={() => setQ('')} aria-label={s.closeL}><SI n="close" /></button>}
            </label>
          </div>
        </div>
      </section>

      <div className="wrap rail">
        <button className={!params.cat ? 'on' : ''} onClick={() => go({ cat: undefined })}><i><SI n="spark" /></i>{s.all}</button>
        {CATS.map((c, i) => (
          <button key={c.slug} className={params.cat === c.slug ? 'on' : ''} onClick={() => go({ cat: c.slug })}>
            <i><SI n={c.icon} /></i>{t.cats[i]}<small>{result.catCounts[c.slug]}</small>
          </button>
        ))}
      </div>

      <div className="wrap shop">
        {open && <div className="fback" onClick={() => setOpen(false)} />}
        <aside className={`fp${open ? ' open' : ''}`}>
          <div className="fph"><strong>{s.filters}</strong><button onClick={() => setOpen(false)} aria-label={s.closeL}><SI n="close" /></button></div>
          <Sec title={s.fPrice}>
            <div className="prng">
              <input type="number" min={0} placeholder={s.fMin} defaultValue={params.min} key={`a${params.min}`} onBlur={e => e.target.value !== (params.min ?? '') && go({ min: e.target.value || undefined })} aria-label={s.fMin} />
              <span>–</span>
              <input type="number" min={0} placeholder={s.fMax} defaultValue={params.max} key={`b${params.max}`} onBlur={e => e.target.value !== (params.max ?? '') && go({ max: e.target.value || undefined })} aria-label={s.fMax} />
            </div>
            <div className="presets">
              <button onClick={() => go({ min: undefined, max: '25' })}>{s.under}</button>
              <button onClick={() => go({ min: '25', max: '100' })}>{s.mid}</button>
              <button onClick={() => go({ min: '100', max: undefined })}>{s.over}</button>
            </div>
          </Sec>
          <Sec title={s.inStock}>
            <Check on={!!params.stock} label={s.fAvail} patch={{ stock: params.stock ? undefined : '1' }} />
            <Check on={!!params.offer} label={s.fOffer} patch={{ offer: params.offer ? undefined : '1' }} />
          </Sec>
          <Sec title={s.fColor}>
            <div className="swf">
              {COLORS.map((c, i) => (
                <button key={c.en} className={params.color === String(i) ? 'on' : ''} style={{ '--c': c.hex } as React.CSSProperties}
                  onClick={() => go({ color: params.color === String(i) ? undefined : String(i) })} aria-label={lang === 'ar' ? c.ar : c.en} aria-pressed={params.color === String(i)} />
              ))}
            </div>
          </Sec>
          <Sec title={s.fBrand}>
            <div className="bch">
              {BRANDS.map((b, i) => <button key={b} className={params.brand === String(i) ? 'on' : ''} onClick={() => go({ brand: params.brand === String(i) ? undefined : String(i) })}>{b}</button>)}
            </div>
          </Sec>
          <button className="btn btn-p fapply" onClick={() => setOpen(false)}>{s.apply} ({result.total})</button>
          <button className="link fclr" onClick={clearAll}>{s.clear}</button>
        </aside>

        <div className={`res${pending ? ' busy' : ''}`}>
          <div className="tb">
            <button className="btn btn-o fbtn" onClick={() => setOpen(true)}><SI n="filter" />{s.filters}{chips.length > 0 && ` (${chips.length})`}</button>
            <div className="tbr">
              <select value={params.sort ?? 'rel'} onChange={e => go({ sort: e.target.value === 'rel' ? undefined : e.target.value })} aria-label={s.sortL}>
                <option value="rel">{s.sRel}</option><option value="new">{s.sNew}</option><option value="low">{s.sLow}</option><option value="high">{s.sHigh}</option><option value="best">{s.sBest}</option>
              </select>
              <div className="vsw" role="group">
                {([['grid', 'grid', s.vGrid], ['mos', 'mosaic', s.vMos], ['lst', 'list', s.vList]] as const).map(([k, ic, l]) => (
                  <button key={k} className={view === k ? 'on' : ''} onClick={() => go({ view: k === 'grid' ? undefined : k })} aria-label={l} title={l} aria-pressed={view === k}><SI n={ic} /></button>
                ))}
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="fchips">
              {chips.map(c => <button key={c.label} onClick={() => go(c.clear)}>{c.label}<SI n="close" /></button>)}
              <button className="link" onClick={clearAll}>{s.clear}</button>
            </div>
          )}

          {result.items.length === 0 ? (
            <div className="emp"><SI n="search" className="big2" /><h3>{s.noT}</h3><p>{s.noP}</p><button className="btn btn-p" onClick={clearAll}>{s.clear}</button></div>
          ) : (
            <div className={`pgrid ${view}`}>
              {result.items.map((p, i) => <ProductCard key={p.id} p={p} onQuick={setQv} feat={view === 'mos' && i % 7 === 0} />)}
            </div>
          )}

          {result.pages > 1 && (
            <nav className="pg" aria-label={s.page}>
              <button disabled={result.page <= 1} onClick={() => go({ page: String(result.page - 1) })} aria-label={s.prev}><SI n="chevL" className="flip" /></button>
              {pageNums.map((n, i) => n === '…' ? <span key={`e${i}`}>…</span> : <button key={n} className={n === result.page ? 'on' : ''} onClick={() => go({ page: String(n) })}>{n}</button>)}
              <button disabled={result.page >= result.pages} onClick={() => go({ page: String(result.page + 1) })} aria-label={s.next}><SI n="chevR" className="flip" /></button>
            </nav>
          )}
        </div>
      </div>
      {qv && <QuickView p={qv} onClose={() => setQv(null)} />}
    </>
  );
}
