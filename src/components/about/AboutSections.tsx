'use client';
import Link from 'next/link';
import { ReactNode, useEffect } from 'react';
import { useSettings } from '@/lib/settings';
import { AB } from '@/lib/about-i18n';
import Icon from '../Icon';

// Icons that are not in the shared sprite
const G: Record<string, ReactNode> = {
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  heart: <path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z" />,
  quote: <path d="M7 17c-2 0-3-1.5-3-3.5C4 10 6 8 9 7M16 17c-2 0-3-1.5-3-3.5 0-3.5 2-5.5 5-6.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};
function AI({ n, className = '' }: { n: string; className?: string }) {
  return G[n]
    ? <svg className={`ico ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true">{G[n]}</svg>
    : <Icon n={n} className={className} />;
}

const VALUES: [string, string][] = [['v1', 'shield'], ['v2', 'heart'], ['v3', 'spark'], ['v4', 'globe']];
const MILESTONES = [1, 2, 3, 4];   // empty this array to hide the journey section
const FOUNDERS = [1, 2];           // one entry per founder (count to be confirmed by the client)

export default function AboutSections() {
  const { lang } = useSettings();
  const a = AB[lang];

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('in'); io.unobserve(el);
      setTimeout(() => el.style.setProperty('--d', '0s'), 1300);
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>('.ac,.tl>div,.fc,.firm,.cband,.ab2>*,.head').forEach((el, i) => {
      el.classList.add('rv'); el.style.setProperty('--d', `${(i % 4) * 80}ms`); io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="crumb"><Link href="/">{a.home}</Link><span>/</span><span>{a.about}</span></div>
          <h1>{a.h1a} <em>{a.h1b}</em></h1>
          <p>{a.lead}</p>
          <i className="chip c1"><AI n="store" /></i>
          <i className="chip c2"><AI n="house" /></i>
          <i className="chip c3"><AI n="spark" /></i>
        </div>
      </section>

      <section style={{ paddingTop: 24 }}><div className="wrap ab2">
        <div><h2>{a.whoT}</h2><p>{a.who1}</p><p>{a.who2}</p></div>
        <div className="ph"><span>{a.img}</span></div>
      </div></section>

      <section style={{ background: 'var(--white)' }}><div className="wrap mv">
        <div className="ac"><i className="ib"><AI n="target" /></i><h3>{a.misT}</h3><p>{a.mis}</p></div>
        <div className="ac"><i className="ib"><AI n="eye" /></i><h3>{a.visT}</h3><p>{a.vis}</p></div>
      </div></section>

      <section><div className="wrap">
        <div className="head"><div><h2>{a.valT}</h2><p className="lead">{a.valS}</p></div></div>
        <div className="vals">
          {VALUES.map(([k, ic]) => <div className="ac" key={k}><i className="ib"><AI n={ic} /></i><h3>{a[k]}</h3><p>{a.vd}</p></div>)}
        </div>
      </div></section>

      {MILESTONES.length > 0 && (
        <section style={{ background: 'var(--white)' }}><div className="wrap">
          <div className="head"><div><h2>{a.hisT}</h2><p className="lead">{a.hisS}</p></div></div>
          <div className="tl">
            {MILESTONES.map(n => <div key={n}><b>{a.yr}</b><h3>{a.ms}</h3><p>{a.md}</p></div>)}
          </div>
        </div></section>
      )}

      <section id="founders"><div className="wrap">
        <div className="head"><div><h2>{a.fndT}</h2><p className="lead">{a.fndS}</p></div></div>
        <div className="fnd">
          {FOUNDERS.map(n => (
            <article className="fc" key={n}>
              <div className="pt"><AI n="user" className="big" /><span>{a.fph}</span></div>
              <div className="bd">
                <h3>{a.fnm}</h3><div className="role">{a.frl}</div>
                <p className="bio">{a.fbio}</p>
                <div className="qt"><AI n="quote" /><span>{a.fqt}</span></div>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section id="our-businesses" style={{ background: 'var(--white)' }}><div className="wrap">
        <div className="head"><div><h2>{a.firT}</h2><p className="lead">{a.firS}</p></div></div>
        <div className="firms">
          {[['hcN', 'hcD', '/house-care'], ['cfN', 'cfD', '/cafeteria']].map(([n, d, href]) => (
            <article className="firm" key={n}>
              <div className="top">
                <div className="lg-ph">{a.logo}</div>
                <div><span className="sep">{a.sep}</span><h3>{a[n]}</h3></div>
              </div>
              <p>{a[d]}</p>
              {/* href is a placeholder: replace with each firm's website */}
              <Link className="go" href={href}>{a.more}<AI n="arrow" /></Link>
            </article>
          ))}
        </div>
      </div></section>

      <section><div className="wrap">
        <div className="cband">
          <div><h2>{a.ctaT}</h2><p>{a.ctaP}</p></div>
          <div className="acts">
            <Link className="btn btn-w" href="/shop">{a.shop}</Link>
            <Link className="btn btn-o" href="/contact">{a.contact}</Link>
          </div>
        </div>
      </div></section>
    </>
  );
}
