'use client';
import Link from 'next/link';
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { useSettings } from '@/lib/settings';
import { openCart, useCart } from '@/lib/cart';
import CartDrawer from './cart/CartDrawer';
import Icon from './Icon';
import { Toggles } from './TopBar';

const LINKS: [string, string][] = [
  ['n1', '/'], ['n2', '/about'], ['n3', '/products'], ['n4', '/branches'], ['n5', '/careers'], ['n6', '/contact'], ['n7', '/shop'],
];

export default function Header() {
  const { t } = useSettings();
  const { count: cart } = useCart();
  const [open, setOpen] = useState(false);
  const [sm, setSm] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = () => setSm(window.scrollY > 20);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    if (open && headerRef.current && drawerRef.current) {
      drawerRef.current.style.setProperty('--hb', `${headerRef.current.getBoundingClientRect().bottom}px`);
    }
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width:1061px)');
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <>
      <header ref={headerRef} className={sm ? 'sm' : ''}>
        <div className="wrap hd">
          <Link className="logo" href="/"><i>BH</i><span>{t.brand}</span></Link>
          <nav className="main">
            {LINKS.map(([k, h]) => <Link key={k} href={h}>{t[k]}</Link>)}
          </nav>
          <div className="act">
            <button className="ic hide-m" aria-label="Search"><Icon n="search" /></button>
            <button className="ic hide-m" aria-label="Account"><Icon n="user" /></button>
            <button className="ic" aria-label="Cart" onClick={openCart}>
              <Icon n="cart" />
              <span key={cart} className={`badge${cart ? ' pop' : ''}`}>{cart > 99 ? '99+' : cart}</span>
            </button>
            <Link className="btn btn-p" href="/shop">{t.shop}</Link>
            <Link className="btn btn-o" href="/wholesale/register">{t.whl}</Link>
            <button className={`ic burger${open ? ' on' : ''}`} onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div ref={drawerRef} className={`drawer${open ? ' open' : ''}`} onClick={close}>
        <nav className="panel" onClick={e => e.stopPropagation()}>
          {LINKS.map(([k, h], i) => (
            <Link key={k} href={h} style={{ '--i': i } as CSSProperties} onClick={close}>{t[k]}</Link>
          ))}
          <div className="dbtn" style={{ '--i': LINKS.length } as CSSProperties}>
            <Link className="btn btn-p" href="/shop" onClick={close}>{t.shop}</Link>
            <Link className="btn btn-o" href="/wholesale/register" onClick={close}>{t.whl}</Link>
            <Toggles />
          </div>
        </nav>
      </div>
      <CartDrawer />
    </>
  );
}
