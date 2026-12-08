'use client';
import Link from 'next/link';
import { ReactNode, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CFG } from '@/lib/store-config';
import { C } from '@/lib/cart-i18n';
import { cartClear, getCoupon, useMounted } from '@/lib/cart';
import { useSettings } from '@/lib/settings';
import { useViewer } from '@/lib/viewer';
import { validateAddress } from '@/lib/validate';
import type { Address } from '@/lib/cart-types';
import { useCartPricing } from './useCartPricing';
import { Totals } from './CartParts';
import ProductArt from '../shop/ProductArt';
import SI from '../shop/SI';

const EMPTY: Address = { email: '', phone: '', name: '', city: '', district: '', street: '', building: '', postal: '' };

export default function CheckoutView() {
  const { lang, money } = useSettings();
  const c = C[lang];
  const router = useRouter();
  const mounted = useMounted();
  const viewer = useViewer();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<number>(-1);
  const [a, setA] = useState<Address>(EMPTY);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [ship, setShip] = useState('standard');
  const [pay, setPay] = useState('online');
  const [busy, setBusy] = useState(false);
  const [srv, setSrv] = useState('');
  const [sumOpen, setSumOpen] = useState(false);
  const { items, data } = useCartPricing({ coupon: mounted ? getCoupon() : '', shipping: ship });

  const set = (k: keyof Address, v: string) => { setA(x => ({ ...x, [k]: v })); if (errs[k]) setErrs(e => ({ ...e, [k]: '' })); };
  const msg = (code: string) => ({ required: c.eReq, phone: c.ePhone, email: c.eEmail, postal: c.ePostal }[code] ?? c.eReq);
  const payments = CFG.payment.filter(p => p.enabled && (!p.wholesaleOnly || viewer === 'approved'));

  const next = (from: number) => {
    if (from === 0 || from === 1) {
      const e = validateAddress(a, ship);
      const keys = from === 0 ? ['email', 'phone'] : ['name', 'city', 'district', 'street', 'building', 'postal'];
      const mine = Object.fromEntries(Object.entries(e).filter(([k]) => keys.includes(k)));
      setErrs(mine);
      if (Object.keys(mine).length) return;
    }
    setDone(d => Math.max(d, from)); setStep(from + 1);
  };

  const place = async () => {
    setBusy(true); setSrv('');
    try {
      const r = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, viewer, coupon: getCoupon(), shipping: ship, payment: pay, address: a }) });
      const j = await r.json();
      if (!r.ok) {
        if (j.errors) { setErrs(j.errors); setStep(j.errors.email || j.errors.phone ? 0 : 1); }
        setSrv(c.srvErr); setBusy(false); return;
      }
      sessionStorage.setItem('bh-last-order', JSON.stringify(j));
      cartClear();
      router.push(`/shop/order-confirmation?no=${j.orderNo}`);
    } catch { setSrv(c.srvErr); setBusy(false); }
  };

  if (!mounted) return <div className="wrap cart"><div className="sk" style={{ height: 360 }} /></div>;
  if (!items.length) {
    return (
      <div className="wrap cempty"><div className="bagfx"><SI n="bag" /><i /><i /><i /></div><h1>{c.empty}</h1><p>{c.emptyP}</p><Link className="btn btn-p" href="/shop">{c.browse}</Link></div>
    );
  }

  const F = ({ k, label, type = 'text', ltr, children }: { k: keyof Address; label: string; type?: string; ltr?: boolean; children?: ReactNode }) => (
    <label className={`fld${errs[k] ? ' er' : ''}`}><span>{label}</span>
      {children ?? <input type={type} dir={ltr ? 'ltr' : undefined} value={a[k]} onChange={e => set(k, e.target.value)} inputMode={ltr ? 'tel' : undefined} />}
      {errs[k] && <small>{msg(errs[k])}</small>}</label>
  );
  const Step = ({ i, title, sum, children }: { i: number; title: string; sum?: string; children: ReactNode }) => (
    <section className={`stp${step === i ? ' open' : ''}${done >= i ? ' dn' : ''}`}>
      <header onClick={() => done >= i - 1 && setStep(i)}>
        <i className="n">{done >= i && step !== i ? <SI n="check" /> : i + 1}</i>
        <div><h2>{title}</h2>{done >= i && step !== i && sum && <p>{sum}</p>}</div>
        {done >= i && step !== i && <button className="link">{c.edit}</button>}
      </header>
      <div className="sbody"><div className="sin"><div className="spad">{children}</div></div></div>
    </section>
  );
  const cityName = CFG.cities.find(x => x.en === a.city);
  const shipLabel = (id: string) => ({ standard: c.dstandard, express: c.dexpress, pickup: c.dpickup }[id] ?? id);
  const payLabel = (id: string) => ({ online: c.ponline, cod: c.pcod, quote: c.pquote }[id] ?? id);
  const payDesc = (id: string) => ({ online: c.ponlineD, cod: c.pcodD, quote: c.pquoteD }[id] ?? '');

  return (
    <div className="wrap cart co">
      <div className="chead"><h1>{c.coT}</h1></div>
      <div className="cgrid">
        <div className="steps">
          <div className="gnote">{c.guest}</div>
          <Step i={0} title={c.s1} sum={`${a.email} · ${a.phone}`}>
            <div className="frow"><F k="email" label={c.email} type="email" ltr /><F k="phone" label={c.phone} type="tel" ltr /></div>
            <button className="btn btn-p" onClick={() => next(0)}>{c.contB}</button>
          </Step>
          <Step i={1} title={ship === 'pickup' ? c.dpickup : c.s2} sum={ship === 'pickup' ? a.name : `${a.name}, ${a.building} ${a.street}, ${a.district}, ${lang === 'ar' ? cityName?.ar : cityName?.en}`}>
            <div className="frow"><F k="name" label={c.fullName} />
              {ship !== 'pickup' && <F k="city" label={c.city}><select value={a.city} onChange={e => set('city', e.target.value)}><option value="">{c.pickCity}</option>{CFG.cities.map(x => <option key={x.en} value={x.en}>{lang === 'ar' ? x.ar : x.en}</option>)}</select></F>}</div>
            {ship !== 'pickup' && <>
              <div className="frow"><F k="district" label={c.district} /><F k="street" label={c.street} /></div>
              <div className="frow"><F k="building" label={c.building} /><F k="postal" label={c.postal} ltr /></div></>}
            <button className="btn btn-p" onClick={() => next(1)}>{c.contB}</button>
          </Step>
          <Step i={2} title={c.s3} sum={`${shipLabel(ship)}`}>
            <div className="chs">
              {data?.methods.map(m => (
                <button key={m.id} className={`ch${ship === m.id ? ' on' : ''}`} onClick={() => { setShip(m.id); setErrs({}); }}>
                  <SI n={m.id === 'pickup' ? 'store' : 'truck'} /><div><b>{shipLabel(m.id)}</b><small>{m.id === 'pickup' ? c.pickupNote : c.eta}</small></div>
                  <strong>{m.fee === 0 ? c.free : money(m.fee)}</strong>
                </button>
              ))}
            </div>
            <button className="btn btn-p" onClick={() => next(2)}>{c.contB}</button>
          </Step>
          <Step i={3} title={c.s4} sum={payLabel(pay)}>
            <div className="chs">
              {payments.map(p => (
                <button key={p.id} className={`ch${pay === p.id ? ' on' : ''}`} onClick={() => setPay(p.id)}>
                  <SI n={p.id === 'quote' ? 'chat' : p.id === 'cod' ? 'bag' : 'shield'} /><div><b>{payLabel(p.id)}</b><small>{payDesc(p.id)}</small></div>
                </button>
              ))}
            </div>
            {srv && <div className="ban bad">{srv}</div>}
            <button className="btn btn-p place" disabled={busy || step !== 3} onClick={place}>{busy ? <><i className="spin" />{c.placing}</> : pay === 'quote' ? c.placeQ : c.place}</button>
          </Step>
        </div>

        <aside className={`csum sticky${sumOpen ? ' open' : ''}`}>
          <button className="sumt" onClick={() => setSumOpen(o => !o)} aria-expanded={sumOpen}><span>{c.showSum}</span><b>{data ? money(data.total) : ''}</b><SI n="chevR" className="chev" /></button>
          <div className="sumb">
            <h3>{c.orderSum}</h3>
            <div className="mini">
              {data?.lines.filter(l => !l.unavailable).map(l => (
                <div key={`${l.id}-${l.color}`}><div className="mt"><ProductArt p={l.product} color={l.color} /><em>{l.qty}</em></div>
                  <span>{lang === 'ar' ? l.product.nameAr : l.product.nameEn}</span><b>{money(l.line)}</b></div>
              ))}
            </div>
            {data && <Totals d={data} />}
          </div>
        </aside>
      </div>
    </div>
  );
}
