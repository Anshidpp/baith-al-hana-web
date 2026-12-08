'use client';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useSettings } from '@/lib/settings';
import { CT } from '@/lib/contact-i18n';
import { MSG_MAX, TOPICS, TOPIC_EXTRA, TOPIC_ICON, Topic } from '@/lib/contact';
import { validateContact } from '@/lib/validate-contact';
import KI from './KI';

// Adaptive contact form: the topic tiles change which extra field is asked (order number / company name).
// Posts JSON to /api/contact (sample endpoint: validates only, nothing is stored or e-mailed yet).
const ERR: Record<string, string> = { required: 'eReq', email: 'eEmail', phone: 'ePhone', short: 'eShort', long: 'eLong' };

export default function ContactForm({ topic, setTopic }: { topic: Topic; setTopic: (t: Topic) => void }) {
  const { lang } = useSettings();
  const c = CT[lang];
  const [v, setV] = useState({ name: '', email: '', phone: '', company: '', orderNo: '', message: '', site: '' });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  const [ref, setRef] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const extra = TOPIC_EXTRA[topic];

  // clear the extra-field error when it is no longer asked
  useEffect(() => { setErrs(e => { const n = { ...e }; delete n.orderNo; delete n.company; return n; }); }, [topic]);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setV(s => ({ ...s, [k]: e.target.value }));
    if (errs[k]) setErrs(s => { const n = { ...s }; delete n[k]; return n; });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const body = { topic, ...v };
    const er = validateContact(body);
    setErrs(er); setFail(false);
    if (Object.keys(er).length) { form.current?.querySelector<HTMLElement>('.er input,.er textarea')?.focus(); return; }
    setBusy(true);
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (r.ok) setRef(j.ref); else if (j.errors) setErrs(j.errors); else setFail(true);
    } catch { setFail(true); }
    setBusy(false);
  };
  const reset = () => { setRef(''); setV({ name: '', email: '', phone: '', company: '', orderNo: '', message: '', site: '' }); setErrs({}); };
  const Err = ({ k }: { k: string }) => (errs[k] ? <small role="alert">{c[ERR[errs[k]] ?? 'eReq']}</small> : null);

  if (ref) {
    return (
      <div className="ctok">
        <div className="ctplane" aria-hidden="true"><KI n="send" /></div>
        <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23" /><path d="M15 27l8 8 14-16" /></svg>
        <h3>{c.okT}</h3><p>{c.okP}</p>
        <div className="ctref"><span>{c.ref}</span><b dir="ltr">{ref}</b></div>
        <button type="button" className="btn btn-o" onClick={reset}>{c.again}</button>
      </div>
    );
  }

  return (
    <form ref={form} className="ctf" onSubmit={submit} noValidate>
      <fieldset className="cttp">
        <legend>{c.topicQ}</legend>
        {TOPICS.map(k => (
          <button type="button" key={k} className={topic === k ? 'on' : ''} aria-pressed={topic === k} onClick={() => setTopic(k)}>
            <i><KI n={TOPIC_ICON[k]} /></i><span>{c[k]}</span>
          </button>
        ))}
      </fieldset>

      <div className="ctf2">
        <label className={`ctfl${errs.name ? ' er' : ''}`}><span>{c.name}</span><input value={v.name} onChange={set('name')} autoComplete="name" /><Err k="name" /></label>
        <label className={`ctfl${errs.email ? ' er' : ''}`}><span>{c.email}</span><input value={v.email} onChange={set('email')} type="email" dir="ltr" autoComplete="email" /><Err k="email" /></label>
      </div>
      <div className="ctf2">
        <label className={`ctfl${errs.phone ? ' er' : ''}`}><span>{c.phone}</span><input value={v.phone} onChange={set('phone')} type="tel" dir="ltr" placeholder="05XXXXXXXX" autoComplete="tel" /><Err k="phone" /></label>
        {extra && (
          <label key={extra} className={`ctfl ctx${errs[extra] ? ' er' : ''}`}><span>{c[extra]}</span>
            <input value={v[extra]} onChange={set(extra)} dir={extra === 'orderNo' ? 'ltr' : undefined} /><Err k={extra} /></label>
        )}
      </div>

      <label className={`ctfl${errs.message ? ' er' : ''}`}>
        <span>{c.msg} <em dir="ltr">{v.message.length}/{MSG_MAX}</em></span>
        <textarea rows={5} value={v.message} onChange={set('message')} />
        <Err k="message" />
      </label>

      {/* honeypot: hidden from people, bots fill it and the server ignores them */}
      <input className="cthp" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.site} onChange={set('site')} />

      {fail && <p className="ctfail" role="alert">{c.srv}</p>}
      <button className="btn btn-p ctsend" disabled={busy}>{busy ? c.sending : <>{c.send}<KI n="send" className="fl" /></>}</button>
    </form>
  );
}
