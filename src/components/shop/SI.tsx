import { ReactNode } from 'react';
import Icon from '../Icon';
// Shop icons that are not in the shared sprite (falls back to the sprite)
const P: Record<string, ReactNode> = {
  heart: <path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z" />,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  plus: <path d="M12 5v14M5 12h14" />, minus: <path d="M5 12h14" />, close: <path d="M6 6l12 12M18 6L6 18" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  grid: <><rect x="4" y="4" width="6.5" height="6.5" rx="1" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" /></>,
  mosaic: <><rect x="4" y="4" width="9" height="9" rx="1" /><rect x="15" y="4" width="5" height="4" rx="1" /><rect x="15" y="10" width="5" height="3" rx="1" /><rect x="4" y="15" width="5" height="5" rx="1" /><rect x="11" y="15" width="9" height="5" rx="1" /></>,
  list: <><path d="M9 6h11M9 12h11M9 18h11" /><circle cx="5" cy="6" r="1" /><circle cx="5" cy="12" r="1" /><circle cx="5" cy="18" r="1" /></>,
  chevL: <path d="M15 6l-6 6 6 6" />, chevR: <path d="M9 6l6 6-6 6" />,
};
export default function SI({ n, className = '' }: { n: string; className?: string }) {
  return P[n]
    ? <svg className={`ico ${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true">{P[n]}</svg>
    : <Icon n={n} className={className} />;
}
