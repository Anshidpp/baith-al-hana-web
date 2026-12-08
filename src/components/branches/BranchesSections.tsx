'use client';
import Link from 'next/link';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { useSettings } from '@/lib/settings';
import { BR } from '@/lib/branches-i18n';
import { BRANCHES, CITY_LIST, BranchType } from '@/lib/branches';
import Icon from '../Icon';

// Icons that are not in the shared sprite
const G: Record<string, ReactNode> = {
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  nav: <path d="M4 11l16-7-7 16-2-7-7-2z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
};
function BI({ n, className = '' }: { n: string; className?: string }) {
  return G[n]
    ? <svg className={`ico ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true">{G[n]}</svg>
    : <Icon n={n} className={className} />;
}

const TYPES: BranchType[] = ['retail', 'wholesale', 'pickup'];
const TYPE_ICON: Record<BranchType, string> = { retail: 'store', wholesale: 'warehouse', pickup: 'box' };
const SERVICES: [string, string][] = [['s1', 'store'], ['s2', 'warehouse'], ['s3', 'box'], ['s4', 'truck']];

export default function BranchesSections() {
  const { lang } = useSettings();
  const b = BR[lang];
  const [q, setQ] = useState('');
  const [city, setCity] = useState<number | null>(null);
  const [type, setType] = useState<BranchType | null>(null);
  const [active, setActive] = useState<string | null>(null);

  // cities that actually have a branch
  const cities = useMemo(() => Array.from(new Set(BRANCHES.map(x => x.city))), []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return BRANCHES.map((x, i) => ({ ...x, n: i + 1 })).filter(x => {
      if (city !== null && x.city !== city) return false;
      if (type && !x.types.includes(type)) return false;
      if (s) {
        const c = CITY_LIST[x.city];
        const hay = `${b.bn} ${x.n} ${c.en} ${c.ar}`.toLowerCase();
        if (!hay.includes(s)) return false;
      }
      return true;
    });
  }, [q, city, type, b.bn]);

  // keep the selected branch valid when filters change
  useEffect(() => {
    if (active && !list.some(x => x.id === active)) setActive(null);
  }, [list, active]);

  // reveal sections on scroll (cards use their own mount animation)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('in'); io.unobserve(el);
      setTimeout(() => el.style.setProperty('--d', '0s'), 1300);
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>('.bsv,.cband,.head').forEach((el, i) => {
      el.classList.add('rv'); el.style.setProperty('--d', `${(i % 4) * 80}ms`); io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const filtered = q !== '' || city !== null || type !== null;
  const reset = () => { setQ(''); setCity(null); setType(null); };
  const cityName = (i: number) => CITY_LIST[i][lang];

  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb"><Link href="/">{b.home}</Link><span>/</span><span>{b.branches}</span></div>
          <h1>{b.h1a} <em>{b.h1b}</em></h1>
          <p>{b.lead}</p>
          <i className="chip c1"><BI n="pin" /></i>
          <i className="chip c2"><BI n="store" /></i>
          <i className="chip c3"><BI n="truck" /></i>
        </div>
      </section>

      <section className="finder"><div className="wrap">
        <div className="tools">
          <label className="srch">
            <BI n="search" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder={b.srch} aria-label={b.srch} />
            {q && <button type="button" onClick={() => setQ('')} aria-label={b.reset}><BI n="x" /></button>}
          </label>
          <div className="chips" role="group" aria-label={b.allC}>
            <button type="button" className={city === null ? 'on' : ''} aria-pressed={city === null} onClick={() => setCity(null)}>{b.allC}</button>
            {cities.map(c => (
              <button type="button" key={c} className={city === c ? 'on' : ''} aria-pressed={city === c} onClick={() => setCity(city === c ? null : c)}>{cityName(c)}</button>
            ))}
          </div>
          <div className="chips" role="group" aria-label={b.allT}>
            <button type="button" className={type === null ? 'on' : ''} aria-pressed={type === null} onClick={() => setType(null)}>{b.allT}</button>
            {TYPES.map(k => (
              <button type="button" key={k} className={type === k ? 'on' : ''} aria-pressed={type === k} onClick={() => setType(type === k ? null : k)}>
                <BI n={TYPE_ICON[k]} />{b[k]}
              </button>
            ))}
          </div>
          <div className="cnt" aria-live="polite">
            <span><b>{list.length}</b> {list.length === 1 ? b.cnt1 : b.cntN}</span>
            {filtered && <button type="button" className="link" onClick={reset}>{b.reset}</button>}
          </div>
        </div>

        <div className="bgrid">
          <div className="blist">
            {list.length === 0 && (
              <div className="empty"><i className="ib"><BI n="pin" /></i><h3>{b.emptyT}</h3><p>{b.emptyP}</p>
                <button type="button" className="btn btn-o" onClick={reset}>{b.reset}</button></div>
            )}
            {list.map((x, i) => (
              <article key={x.id} className={`bcard${active === x.id ? ' act' : ''}`} style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
                onMouseEnter={() => setActive(x.id)} onFocus={() => setActive(x.id)}>
                <div className="bt">
                  <i className="ib"><BI n="store" /></i>
                  <div>
                    <small>{cityName(x.city)}</small>
                    <h3>{b.bn} {x.n}</h3>
                  </div>
                </div>
                <ul className="meta">
                  <li><BI n="pin" /><span>{b.addr}</span></li>
                  <li><BI n="phone" /><span dir="ltr">{b.ph}</span></li>
                  <li><BI n="clock" /><span>{b.hrs}</span></li>
                </ul>
                <div className="tags">
                  {x.types.map(k => <span key={k}>{b[k]}</span>)}
                </div>
                <div className="bact">
                  {/* hrefs are placeholders: set tel / whatsapp / maps on each branch in src/lib/branches.ts */}
                  <a className="btn btn-p" href={x.tel ? `tel:${x.tel}` : '#'}><BI n="phone" />{b.call}</a>
                  <a className="btn btn-o" href={x.whatsapp ? `https://wa.me/${x.whatsapp}` : '#'}><BI n="chat" />{b.wa}</a>
                  <a className="btn btn-o" href={x.maps ?? '#'}><BI n="nav" />{b.dir}</a>
                </div>
              </article>
            ))}
          </div>

          <aside className="map" aria-label={b.mapPh}>
            <div className="mapbox">
              <div className="grid" />
              {list.map(x => (
                <button type="button" key={x.id} className={`pinb${active === x.id ? ' act' : ''}`}
                  style={{ insetInlineStart: `${x.pin[0]}%`, top: `${x.pin[1]}%` }}
                  onClick={() => setActive(x.id)} aria-label={`${b.bn} ${x.n}`}>
                  <BI n="pin" /><span>{x.n}</span>
                </button>
              ))}
              <span className="mapph">{b.mapPh}</span>
            </div>
            <p className="note">{b.mapNote}</p>
          </aside>
        </div>
      </div></section>

      <section style={{ background: 'var(--white)' }}><div className="wrap">
        <div className="head"><div><h2>{b.svcT}</h2><p className="lead">{b.svcS}</p></div></div>
        <div className="bsvs">
          {SERVICES.map(([k, ic]) => <div className="bsv" key={k}><i className="ib"><BI n={ic} /></i><h3>{b[k]}</h3><p>{b.sd}</p></div>)}
        </div>
      </div></section>

      <section><div className="wrap">
        <div className="cband">
          <div><h2>{b.ctaT}</h2><p>{b.ctaP}</p></div>
          <div className="acts">
            <Link className="btn btn-w" href="/shop">{b.shop}</Link>
            <Link className="btn btn-o" href="/contact">{b.contact}</Link>
          </div>
        </div>
      </div></section>
    </>
  );
}
