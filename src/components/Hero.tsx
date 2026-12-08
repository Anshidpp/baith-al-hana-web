'use client';
import Link from 'next/link';
import { useSettings } from '@/lib/settings';
import Icon from './Icon';

export default function Hero() {
  const { t } = useSettings();
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hg">
          <div>
            <h1>{t.h1}</h1>
            <p>{t.h1p}</p>
            <div className="cta">
              <Link className="btn btn-p" href="/shop">{t.exp}</Link>
              <Link className="btn btn-o" href="/about">{t.abt}</Link>
            </div>
          </div>
          <div className="hc">
            <div className="ph a"><span>Image: home lifestyle</span></div>
            <div className="ph"><span>Image: storage</span></div>
            <div className="ph"><span>Image: kitchenware</span></div>
            <i className="chip c1"><Icon n="house" /></i>
            <i className="chip c2"><Icon n="box" /></i>
            <i className="chip c3"><Icon n="pot" /></i>
          </div>
        </div>
        <div className="hbar">
          {['b1', 'b2', 'b3'].map(k => <span key={k}><Icon n="check" /><b>{t[k]}</b></span>)}
        </div>
      </div>
    </section>
  );
}
