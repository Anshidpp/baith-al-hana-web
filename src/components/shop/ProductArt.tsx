import { CSSProperties } from 'react';
import { CATS, COLORS, Product } from '@/lib/catalog-meta';
import Icon from '../Icon';

// Generative placeholder artwork so every product looks unique until real photos exist.
// Reacts to the selected colour and gallery view.
export default function ProductArt({ p, color, view = 0 }: { p: Product; color?: number; view?: number }) {
  const hex = COLORS[color ?? p.color].hex;
  return (
    <div className="art" data-v={view} style={{ '--c': hex, '--h': p.hue } as CSSProperties}>
      <i className="o1" /><i className="o2" />
      <Icon n={CATS[p.cat].icon} className="big" />
    </div>
  );
}
