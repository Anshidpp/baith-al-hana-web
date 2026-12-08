'use client';
import { Product } from '@/lib/catalog-meta';
import { useSettings } from '@/lib/settings';
import { useViewer } from '@/lib/viewer';
import { S } from '@/lib/shop-i18n';

export default function Price({ p }: { p: Product }) {
  const { money, lang } = useSettings();
  const v = useViewer();
  const s = S[lang];
  if (p.quoteOnly) return <div className="pr q">{s.poR}</div>;
  if (v === 'approved') {
    return <div className="pr"><span className="w">{s.wh}</span><b>{s.from} {money(p.tiers[p.tiers.length - 1].price)}</b><s>{money(p.retail)}</s></div>;
  }
  return <div className="pr"><b>{money(p.retail)}</b>{p.old && <s>{money(p.old)}</s>}</div>;
}
