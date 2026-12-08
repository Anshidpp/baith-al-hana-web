'use client';
import Link from 'next/link';
import { useSettings } from '@/lib/settings';
import Icon from './Icon';

export function Promo() {
  const { t } = useSettings();
  return (
    <section><div className="wrap">
      <div className="promo">
        <div className="t"><h2>{t.prT}</h2><p>{t.prP}</p><Link className="btn btn-w" href="/shop">{t.prB}</Link></div>
        <div className="ph"><span>Image: campaign</span></div>
      </div>
    </div></section>
  );
}

const WHY = [['y1', 'shield'], ['y2', 'tag'], ['y3', 'chat'], ['y4', 'spark']];
export function Why() {
  const { t } = useSettings();
  return (
    <section><div className="wrap">
      <div className="head"><h2>{t.whyT}</h2></div>
      <div className="why">
        {WHY.map(([k, ic]) => (
          <div key={k}><i className="ib"><Icon n={ic} /></i><h3>{t[k]}</h3><p>{t.yp}</p></div>
        ))}
      </div>
    </div></section>
  );
}

const STEPS = [['j1', 'globe'], ['j2', 'warehouse'], ['j3', 'store'], ['j4', 'truck']];
export function Journey() {
  const { t } = useSettings();
  return (
    <section style={{ background: 'var(--white)' }}><div className="wrap">
      <div className="head"><div><h2>{t.jT}</h2><p className="lead">{t.jP}</p></div></div>
      <div className="jr">
        {STEPS.map(([k, ic]) => (
          <div key={k}><i className="ib"><Icon n={ic} /></i><h3>{t[k]}</h3><p>{t.jp}</p></div>
        ))}
      </div>
    </div></section>
  );
}

export function Newsletter() {
  const { t } = useSettings();
  return (
    <section><div className="wrap">
      <div className="nl">
        <div><h2 style={{ fontSize: 26 }}>{t.nlT}</h2><p className="lead" style={{ marginTop: 6 }}>{t.nlP}</p></div>
        <form onSubmit={e => e.preventDefault()}>
          <input type="email" required aria-label="Email" placeholder={t.em} />
          <button className="btn btn-p">{t.sub}</button>
        </form>
      </div>
    </div></section>
  );
}
