import { ReactNode } from 'react';
import Icon from '../Icon';

// Contact icons that are not in the shared sprite (falls back to the sprite)
const G: Record<string, ReactNode> = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z" />,
  wa: <><path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z" /><path d="M9 9c.2 2.4 2.6 4.8 6 6l1-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" /></>,
  send: <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3zM10 13l11-10" />,
  chev: <path d="M6 9l6 6 6-6" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};
export default function KI({ n, className = '' }: { n: string; className?: string }) {
  return G[n]
    ? <svg className={`ico ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true">{G[n]}</svg>
    : <Icon n={n} className={className} />;
}
