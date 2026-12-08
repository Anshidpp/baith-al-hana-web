'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSettings } from '@/lib/settings';
import { CT } from '@/lib/contact-i18n';
import { CONTACT, DAYS, TOPICS, TOPIC_ICON, Topic } from '@/lib/contact';
import KI from './KI';
import ContactForm from './ContactForm';

export default function ContactSections() {
  const { lang } = useSettings();
  const c = CT[lang];
  const [topic, setTopic] = useState<Topic>('general');
  const [copied, setCopied] = useState<string | null>(null);
  const [today, setToday] = useState(-1);
  const [faq, setFaq] = useState<number | null>(null);

  // /contact?topic=wholesale preselects a topic (other pages can link here with it)
  useEffect(() => {
    const t = new URLSearchParams(location.search).get('topic') as Topic | null;
    if (t && TOPICS.includes(t)) setTopic(t);
    setToday((new Date().getDay() + 1) % 7);   // JS: Sunday=0. Our week starts Saturday.
  }, []);

  // reveal blocks on scroll
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement; el.classList.add('in'); io.unobserve(el);
      setTimeout(() => el.style.setProperty('--d', '0s'), 1300);
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>('.ctch,.ctcard,.ctband,.head').forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', `${(i % 4) * 80}ms`); io.observe(el); });
    return () => io.disconnect();
  }, []);

  const copy = async (k: string, text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(k); setTimeout(() => setCopied(null), 1600); } catch { /* clipboard blocked */ }
  };
  const pickTopic = (t: Topic) => { setTopic(t); document.getElementById('message')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  // each channel: real value from CONTACT when set, otherwise the [placeholder] text
  const CH = [
    { k: 'call', ic: 'phone', label: c.call, val: CONTACT.phone, ph: c.vPh, href: CONTACT.phone ? `tel:${CONTACT.phone.replace(/\s/g, '')}` : '#' },
    { k: 'wa', ic: 'wa', label: c.wa, val: CONTACT.whatsapp, ph: c.vWa, href: CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}` : '#' },
    { k: 'mail', ic: 'mail', label: c.mail, val: CONTACT.email, ph: c.vMail, href: CONTACT.email ? `mailto:${CONTACT.email}` : '#' },
    { k: 'visit', ic: 'pin', label: c.visit, val: CONTACT.address, ph: c.vAd, href: CONTACT.maps || '#' },
  ];

  return (
    <>
      {/* ===== hero: a conversation that starts itself ===== */}
      <section className="cth">
        <div className="wrap cth-g">
          <div>
            <div className="ctcrumb"><Link href="/">{c.home}</Link><span>/</span><span>{c.contact}</span></div>
            <h1>{c.h1a} <em>{c.h1b}</em></h1>
            <p>{c.lead}</p>
          </div>
          <div className="ctchat" aria-label={c.hb1}>
            <div className="ctb in-b"><i className="av">BH</i><p>{c.hb1}</p></div>
            <div className="ctb out-b"><p className="typing" aria-hidden="true"><s /><s /><s /></p></div>
            <div className="ctq" role="group" aria-label={c.pick}>
              <small>{c.pick}</small>
              <div>{TOPICS.map(k => <button type="button" key={k} onClick={() => pickTopic(k)}><KI n={TOPIC_ICON[k]} />{c[k]}</button>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== direct channels with copy buttons ===== */}
      <section style={{ paddingTop: 24 }}><div className="wrap">
        <div className="head"><div><h2>{c.chT}</h2><p className="lead">{c.chS}</p></div></div>
        <div className="ctchs">
          {CH.map(x => (
            <div className="ctch" key={x.k}>
              <i className="ib"><KI n={x.ic} /></i>
              <h3>{x.label}</h3>
              {/* hrefs are placeholders until real values are set in src/lib/contact.ts */}
              <a href={x.href} dir={x.k === 'visit' ? undefined : 'ltr'} className={x.val ? '' : 'ph'}>{x.val || x.ph}</a>
              {x.k !== 'visit' && (
                <button type="button" onClick={() => copy(x.k, x.val || x.ph)} aria-label={`${c.copy}: ${x.label}`}>
                  <KI n={copied === x.k ? 'check' : 'copy'} />{copied === x.k ? c.copied : c.copy}
                </button>
              )}
            </div>
          ))}
        </div>
      </div></section>

      {/* ===== form + side info ===== */}
      <section id="message" style={{ background: 'var(--white)' }}><div className="wrap ctmain">
        <div className="ctcard ctformc">
          <h2>{c.fT}</h2><p className="lead">{c.fS}</p>
          <ContactForm topic={topic} setTopic={setTopic} />
        </div>

        <aside className="ctside">
          <div className="ctcard">
            <h3><KI n="clock" />{c.hrT}</h3><p className="ctsub">{c.hrS}</p>
            <ul className="cthrs">
              {DAYS.map((d, i) => (
                <li key={d} className={today === i ? 'now' : ''}><span>{c[d]}{today === i && <em>{c.today}</em>}</span><b>{c.hv}</b></li>
              ))}
            </ul>
          </div>
          <div className="ctcard ctmapc">
            <div className="ctmap"><i className="ctpin"><KI n="pin" /></i><span>{c.mapPh}</span></div>
            <div className="ctmapa">
              <a className="btn btn-p" href={CONTACT.maps || '#'}><KI n="pin" />{c.dir}</a>
              <Link className="btn btn-o" href="/branches">{c.brs}</Link>
            </div>
          </div>
        </aside>
      </div></section>

      {/* ===== quick answers ===== */}
      <section><div className="wrap ctfaq">
        <div className="head"><div><h2>{c.faqT}</h2><p className="lead">{c.faqS}</p></div></div>
        <div className="ctfl2">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className={`ctq2${faq === i ? ' open' : ''}`}>
              <button type="button" aria-expanded={faq === i} aria-controls={`fq-${i}`} onClick={() => setFaq(faq === i ? null : i)}>
                <span>{c.q}</span><KI n="chev" />
              </button>
              <div className="ctq2b" id={`fq-${i}`} role="region"><div><p>{c.a}</p></div></div>
            </div>
          ))}
        </div>
      </div></section>

      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="ctband">
          <div><h2>{c.ctaT}</h2><p>{c.ctaP}</p></div>
          <div className="acts">
            <Link className="btn btn-w" href="/branches">{c.br}</Link>
            <Link className="btn btn-o" href="/shop">{c.shop}</Link>
          </div>
        </div>
      </div></section>
    </>
  );
}
