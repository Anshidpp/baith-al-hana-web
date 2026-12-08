'use client';
import { useState } from 'react';
import { useSettings } from '@/lib/settings';
import { S } from '@/lib/shop-i18n';
import { Viewer, setViewer, useViewer } from '@/lib/viewer';
import SI from './SI';

// Design-review helper: shows how guest / retail / pending / approved wholesale users see prices. Remove before launch.
export default function ViewerSwitch() {
  const { lang } = useSettings();
  const s = S[lang];
  const v = useViewer();
  const [open, setOpen] = useState(false);
  const opts: [Viewer, string][] = [['guest', s.vG], ['retail', s.vR], ['pending', s.vP], ['approved', s.vA]];
  return (
    <div className={`vs${open ? ' open' : ''}`}>
      <button className="vt" onClick={() => setOpen(o => !o)} aria-label={s.viewAs} aria-expanded={open}><SI n="eye" /></button>
      <div className="vp">
        <strong>{s.viewAs}</strong>
        {opts.map(([k, l]) => <button key={k} className={v === k ? 'on' : ''} onClick={() => setViewer(k)}>{l}</button>)}
      </div>
    </div>
  );
}
