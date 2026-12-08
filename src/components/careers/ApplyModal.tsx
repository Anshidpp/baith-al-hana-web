'use client';
import { DragEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { useSettings } from '@/lib/settings';
import { CR } from '@/lib/careers-i18n';
import { CITY_LIST, CV_EXT, CV_MAX, ROLES } from '@/lib/careers';
import { validateApplication } from '@/lib/validate-application';
import CI from './CI';

// Slide-in application sheet with drag and drop CV upload.
// Posts to /api/applications (sample endpoint: validates only, nothing is stored yet).
const ERR: Record<string, string> = { required: 'eReq', email: 'eEmail', phone: 'ePhone', file: 'eFile', consent: 'eConsent', long: 'eLong' };
const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default function ApplyModal({ preset, roleName, onClose, onDone }: { preset: string; roleName: (id: string) => string; onClose: () => void; onDone: () => void }) {
  const { lang } = useSettings();
  const c = CR[lang];
  const [role, setRole] = useState(preset);
  const [file, setFile] = useState<File | null>(null);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState('');
  const [fail, setFail] = useState(false);
  const [drag, setDrag] = useState(false);
  const [closing, setClosing] = useState(false);
  const [note, setNote] = useState('');
  const first = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);

  const close = () => { setClosing(true); setTimeout(ref ? onDone : onClose, 280); };
  useEffect(() => {
    first.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);

  const pick = (f: File | null | undefined) => {
    if (!f) return;
    const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
    if (!CV_EXT.includes(ext) || f.size > CV_MAX) { setFile(null); setErrs(e => ({ ...e, file: 'file' })); return; }
    setFile(f); setErrs(e => { const n = { ...e }; delete n.file; return n; });
  };
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const fd = new FormData(form.current!);
    const v = validateApplication({ name: String(fd.get('name')), email: String(fd.get('email')), phone: String(fd.get('phone')), city: String(fd.get('city')), consent: fd.get('consent') === 'on' }, file);
    if (note.length > 600) v.note = 'long';
    setErrs(v); setFail(false);
    if (Object.keys(v).length) { form.current?.querySelector<HTMLElement>('.er input,.er select,.er textarea')?.focus(); return; }
    fd.set('role', role); fd.set('cv', file!);
    setBusy(true);
    try {
      const r = await fetch('/api/applications', { method: 'POST', body: fd });
      const j = await r.json();
      if (r.ok) setRef(j.ref);
      else if (j.errors) setErrs(j.errors);
      else setFail(true);
    } catch { setFail(true); }
    setBusy(false);
  };

  const Err = ({ k }: { k: string }) => (errs[k] ? <small role="alert">{c[ERR[errs[k]] ?? 'eReq']}</small> : null);

  return (
    <div className={`cra${closing ? ' out' : ''}`} onClick={close}>
      <aside className="crsh" role="dialog" aria-modal="true" aria-label={c.fT} onClick={e => e.stopPropagation()}>
        <div className="crsh-h">
          <div><strong>{c.fT}</strong><small>{c.fFor}: {role === 'general' ? c.fGen : roleName(role)}</small></div>
          <button type="button" onClick={close} aria-label={c.close}><CI n="x" /></button>
        </div>

        {ref ? (
          <div className="crok">
            <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23" /><path d="M15 27l8 8 14-16" /></svg>
            <h3>{c.okT}</h3><p>{c.okP}</p>
            <div className="crref"><span>{c.ref}</span><b dir="ltr">{ref}</b></div>
            <button type="button" className="btn btn-p" onClick={close}>{c.okB}</button>
          </div>
        ) : (
          <form ref={form} className="crf" onSubmit={submit} noValidate>
            <label className="fld2"><span>{c.fFor}</span>
              <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="general">{c.fGen}</option>
                {ROLES.map(r => <option key={r.id} value={r.id}>{roleName(r.id)}</option>)}
              </select>
            </label>
            <div className="crf2">
              <label className={`fld2${errs.name ? ' er' : ''}`}><span>{c.fName}</span><input ref={first} name="name" autoComplete="name" /><Err k="name" /></label>
              <label className={`fld2${errs.city ? ' er' : ''}`}><span>{c.fCity}</span>
                <select name="city" defaultValue=""><option value="" disabled>{c.fPick}</option>{CITY_LIST.map(x => <option key={x.en} value={x.en}>{x[lang]}</option>)}</select><Err k="city" /></label>
            </div>
            <div className="crf2">
              <label className={`fld2${errs.email ? ' er' : ''}`}><span>{c.fEmail}</span><input name="email" type="email" dir="ltr" autoComplete="email" /><Err k="email" /></label>
              <label className={`fld2${errs.phone ? ' er' : ''}`}><span>{c.fPhone}</span><input name="phone" type="tel" dir="ltr" placeholder="05XXXXXXXX" autoComplete="tel" /><Err k="phone" /></label>
            </div>

            <div className={`fld2${errs.file ? ' er' : ''}`}>
              <span>{c.fCv}</span>
              {file ? (
                <div className="crfile"><CI n="file" /><div><b>{file.name}</b><small>{kb(file.size)}</small></div>
                  <button type="button" onClick={() => setFile(null)} aria-label={c.fRemove} title={c.fRemove}><CI n="x" /></button></div>
              ) : (
                <label className={`crdrop${drag ? ' on' : ''}`} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={onDrop}>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={e => pick(e.target.files?.[0])} />
                  <i className="ib"><CI n="upload" /></i>
                  <span>{c.fDrop} <u>{c.fBrowse}</u></span><small>{c.fHint}</small>
                </label>
              )}
              <Err k="file" />
            </div>

            <label className={`fld2${errs.note ? ' er' : ''}`}><span>{c.fNote} <em dir="ltr">{note.length}/600</em></span>
              <textarea name="note" rows={3} value={note} onChange={e => setNote(e.target.value)} /><Err k="note" /></label>

            <label className={`crck${errs.consent ? ' er' : ''}`}><input type="checkbox" name="consent" /><span>{c.fConsent}</span></label>
            <Err k="consent" />
            {fail && <p className="crfail" role="alert">{c.srv}</p>}
            <button className="btn btn-p crsend" disabled={busy}>{busy ? c.sending : c.send}</button>
          </form>
        )}
      </aside>
    </div>
  );
}
