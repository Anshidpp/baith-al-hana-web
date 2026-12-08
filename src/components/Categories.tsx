'use client';
import Link from 'next/link';
import { useSettings } from '@/lib/settings';
import Icon from './Icon';

const CATS = [
  { icon: 'house', slug: 'household' }, { icon: 'box', slug: 'storage' }, { icon: 'pot', slug: 'kitchenware' },
  { icon: 'vase', slug: 'home-decor' }, { icon: 'cloth', slug: 'textiles' }, { icon: 'leaf', slug: 'garden' },
  { icon: 'gift', slug: 'gifts' }, { icon: 'bag', slug: 'accessories' },
];

export default function Categories() {
  const { t } = useSettings();
  return (
    <section id="cats" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div><h2>{t.catT}</h2><p className="lead">{t.catP}</p></div>
          <Link className="link" href="/shop/categories">{t.all}</Link>
        </div>
        <div className="cats">
          {CATS.map((c, i) => (
            <Link key={c.slug} className="cat" href={`/shop?cat=${c.slug}`}>
              <div className="ph">
                <Icon n={c.icon} className="big" />
                <i className="ib"><Icon n={c.icon} /></i>
                <span>Image</span>
              </div>
              <strong>{t.cats[i]}</strong><small>{t.cs}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
