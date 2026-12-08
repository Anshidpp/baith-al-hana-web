'use client';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSettings } from '@/lib/settings';
import { CR } from '@/lib/careers-i18n';
import { CITY_LIST, DEPTS, JOB_TYPES, ROLES, Dept, JobType } from '@/lib/careers';
import CI from './CI';
import ApplyModal from './ApplyModal';

const DEPT_ICON: Record<Dept, string> = { retail: 'store', warehouse: 'warehouse', sales: 'briefcase', support: 'chat' };
const PERKS: [string, string][] = [['p1', 'coin'], ['p2', 'grow'], ['p3', 'users'], ['p4', 'heart'], ['p5', 'clock'], ['p6', 'book']];
const STEPS = ['st1', 'st2', 'st3', 'st4'];
const STEP_ICON = ['file', 'search', 'chat', 'spark'];

// counts up from 0 once on load (instant when the visitor prefers reduced motion)
function useCountUp(target: number, ms = 1100) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(target); return; }
    let raf = 0; const t0 = performance.now();
    const f = (t: number) => { const p = Math.min(1, (t - t0) / ms); setV(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export default function CareersSections() {
  const { lang } = useSettings();
  const c = CR[lang];
  const [dept, setDept] = useState<Dept | null>(null);
  const [type, setType] = useState<JobType | null>(null);
  const [city, setCity] = useState<number | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [apply, setApply] = useState<string | null>(null);   // role id, 'general' or null (closed)
  const [copied, setCopied] = useState<string | null>(null);
  const [lit, setLit] = useState(0);
  const steps = useRef<HTMLDivElement>(null);

  const roleName = useCallback((id: string) => `${c.rn} ${id}`, [c.rn]);
  const cities = useMemo(() => Array.from(new Set(ROLES.map(r => r.city))), []);
  const list = useMemo(() => ROLES.filter(r => (!dept || r.dept === dept) && (!type || r.type === type) && (city === null || r.city === city)), [dept, type, city]);
  const nDept = useCountUp(DEPTS.length), nRoles = useCountUp(ROLES.length), nCity = useCountUp(cities.length);
  const filtered = dept !== null || type !== null || city !== null;
  const reset = () => { setDept(null); setType(null); setCity(null); };

  // deep link: /careers#r-3 opens that role
  useEffect(() => {
    const go = () => {
      const m = location.hash.match(/^#r-(\d+)$/);
      if (!m || !ROLES.some(r => r.id === m[1])) return;
      reset(); setOpen(m[1]);
      setTimeout(() => document.getElementById(`r-${m[1]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
    };
    go(); window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    history.replaceState(null, '', next ? `#r-${next}` : location.pathname + location.search);
  };
  const share = async (id: string) => {
    try { await navigator.clipboard.writeText(`${location.origin}${location.pathname}#r-${id}`); setCopied(id); setTimeout(() => setCopied(null), 1600); } catch { /* clipboard blocked */ }
  };

  // vertical stepper: the line fills while the section scrolls through the viewport
  useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      const el = steps.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height));
      el.style.setProperty('--p', String(p));
      const n = p <= 0 ? 0 : Math.min(STEPS.length, Math.floor(p * (STEPS.length - 1) + 0.5) + 1);
      setLit(n);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(f); };
    f(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  // reveal blocks on scroll
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement; el.classList.add('in'); io.unobserve(el);
      setTimeout(() => el.style.setProperty('--d', '0s'), 1300);
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>('.crt,.crgen,.head').forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', `${(i % 4) * 80}ms`); io.observe(el); });
    return () => io.disconnect();
  }, []);

  const tape = [...DEPTS.map(d => c[d]), c.p1, c.p2, c.p3].filter((x, i, a) => a.indexOf(x) === i);

  return (
    <>
      {/* ===== hero: full-bleed burgundy with a live "hiring now" panel ===== */}
      <section className="crh">
        <div className="wrap crh-g">
          <div>
            <div className="crh-crumb"><Link href="/">{c.home}</Link><span>/</span><span>{c.careers}</span></div>
            <h1>{c.h1a} <em>{c.h1b}</em></h1>
            <p>{c.lead}</p>
            <div className="crh-cta">
              <a className="btn btn-w" href="#roles">{c.see}<CI n="arrow" className="fl" /></a>
              <button type="button" className="btn btn-ghost" onClick={() => setApply('general')}>{c.gen}</button>
            </div>
          </div>
          <div className="crlive" aria-label={c.live}>
            <div className="crlive-h"><i className="pulse" /><b>{c.live}</b></div>
            <div className="crlive-n">
              <div><strong>{nRoles}</strong><span>{c.stR}</span></div>
              <div><strong>{nDept}</strong><span>{c.stT}</span></div>
              <div><strong>{nCity}</strong><span>{c.stC}</span></div>
            </div>
            <ul>
              {ROLES.slice(0, 3).map(r => (
                <li key={r.id}><a href={`#r-${r.id}`}><i className="ib"><CI n={DEPT_ICON[r.dept]} /></i><span><b>{roleName(r.id)}</b><small>{c[r.dept]}</small></span><CI n="arrow" className="fl" /></a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="crm" aria-hidden="true">
          <div className="crm-t">{[0, 1].map(k => <div key={k}>{tape.map(w => <span key={w + k}><CI n="spark" />{w}</span>)}</div>)}</div>
        </div>
      </section>

      {/* ===== perks: bento grid ===== */}
      <section><div className="wrap">
        <div className="head"><div><h2>{c.perksT}</h2><p className="lead">{c.perksS}</p></div></div>
        <div className="crb">
          {PERKS.map(([k, ic]) => (
            <div className="crt" key={k}><i className="ib"><CI n={ic} /></i><h3>{c[k]}</h3><p>{c.pd}</p></div>
          ))}
        </div>
      </div></section>

      {/* ===== open roles: filter tabs + accordion ===== */}
      <section id="roles" style={{ background: 'var(--white)' }}><div className="wrap">
        <div className="head"><div><h2>{c.rolesT}</h2><p className="lead">{c.rolesS}</p></div></div>

        <div className="crtabs" role="tablist" aria-label={c.allD}>
          <button type="button" role="tab" aria-selected={dept === null} className={dept === null ? 'on' : ''} onClick={() => setDept(null)}>{c.allD}<em>{ROLES.length}</em></button>
          {DEPTS.map(d => (
            <button type="button" role="tab" aria-selected={dept === d} key={d} className={dept === d ? 'on' : ''} onClick={() => setDept(dept === d ? null : d)}>
              <CI n={DEPT_ICON[d]} />{c[d]}<em>{ROLES.filter(r => r.dept === d).length}</em>
            </button>
          ))}
        </div>
        <div className="crsel">
          <label><select value={type ?? ''} onChange={e => setType((e.target.value || null) as JobType | null)} aria-label={c.allT}>
            <option value="">{c.allT}</option>{JOB_TYPES.map(t => <option key={t} value={t}>{c[t]}</option>)}</select></label>
          <label><select value={city ?? ''} onChange={e => setCity(e.target.value === '' ? null : Number(e.target.value))} aria-label={c.allC}>
            <option value="">{c.allC}</option>{cities.map(i => <option key={i} value={i}>{CITY_LIST[i][lang]}</option>)}</select></label>
          <span className="crcnt" aria-live="polite"><b>{list.length}</b> {list.length === 1 ? c.cnt1 : c.cntN}{filtered && <button type="button" className="link" onClick={reset}>{c.reset}</button>}</span>
        </div>

        <div className="crl">
          {list.length === 0 && (
            <div className="crempty"><i className="ib"><CI n="briefcase" /></i><h3>{c.emptyT}</h3><p>{c.emptyP}</p>
              <div><button type="button" className="btn btn-o" onClick={reset}>{c.reset}</button> <button type="button" className="btn btn-p" onClick={() => setApply('general')}>{c.gen}</button></div></div>
          )}
          {list.map((r, i) => {
            const on = open === r.id;
            return (
              <article id={`r-${r.id}`} key={r.id} className={`crr${on ? ' open' : ''}`} style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}>
                <button type="button" className="crr-h" aria-expanded={on} aria-controls={`rp-${r.id}`} onClick={() => toggle(r.id)}>
                  <i className="ib"><CI n={DEPT_ICON[r.dept]} /></i>
                  <span className="crr-t"><b>{roleName(r.id)}</b>
                    <small><span><CI n="briefcase" />{c[r.dept]}</span><span><CI n="pin" />{CITY_LIST[r.city][lang]}</span><span><CI n="clock" />{c[r.type]}</span></small></span>
                  <CI n="chev" className="crr-c" />
                </button>
                <div className="crr-b" id={`rp-${r.id}`} role="region"><div className="crr-in"><div className="crr-p">
                  <div className="crr-ab"><h4>{c.aboutR}</h4><p>{c.aboutD}</p></div>
                  <div><h4>{c.doT}</h4><ul><li>{c.b}</li><li>{c.b}</li><li>{c.b}</li></ul></div>
                  <div><h4>{c.lookT}</h4><ul><li>{c.r}</li><li>{c.r}</li><li>{c.r}</li></ul></div>
                  <div className="crr-a">
                    <button type="button" className="btn btn-p" onClick={() => setApply(r.id)}>{c.apply}<CI n="arrow" className="fl" /></button>
                    <button type="button" className="btn btn-o" onClick={() => share(r.id)}><CI n={copied === r.id ? 'check' : 'link'} />{copied === r.id ? c.copied : c.share}</button>
                  </div>
                </div></div></div>
              </article>
            );
          })}
        </div>
      </div></section>

      {/* ===== how hiring works: scroll-driven stepper ===== */}
      <section><div className="wrap crs">
        <div className="crs-l"><h2>{c.stepT}</h2><p className="lead">{c.stepS}</p></div>
        <div className="crs-r" ref={steps}>
          <div className="crs-line"><i /></div>
          {STEPS.map((k, i) => (
            <div key={k} className={`crstep${lit > i ? ' on' : ''}`}>
              <span className="crdot"><CI n={STEP_ICON[i]} /></span>
              <div><small>0{i + 1}</small><h3>{c[k]}</h3><p>{c.sd}</p></div>
            </div>
          ))}
        </div>
      </div></section>

      {/* ===== general application ===== */}
      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="crgen">
          <div><h2>{c.genT}</h2><p>{c.genP}</p></div>
          <button type="button" className="btn btn-w" onClick={() => setApply('general')}>{c.gen}</button>
        </div>
      </div></section>

      {apply && <ApplyModal key={apply} preset={apply} roleName={roleName} onClose={() => setApply(null)} onDone={() => setApply(null)} />}
    </>
  );
}
