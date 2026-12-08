'use client';
import Link from 'next/link';
import { useSettings } from '@/lib/settings';

export default function Footer() {
  const { t } = useSettings();
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div><h3>{t.brand}</h3><p>{t.fa}</p><p>{t.fc}</p></div>
          <div><h3>{t.fc1}</h3>
            <Link href="/about">{t.n2}</Link><Link href="/branches">{t.n4}</Link>
            <Link href="/careers">{t.n5}</Link><Link href="/contact">{t.n6}</Link></div>
          <div><h3>{t.fc2}</h3>
            <Link href="/shop/categories">{t.catT}</Link><Link href="/shop/products">{t.featT}</Link><Link href="/shipping-returns">{t.rt}</Link></div>
          <div><h3>{t.fc3}</h3>
            <Link href="/wholesale/register">{t.ap}</Link><Link href="/account/quotes">{t.rq}</Link><Link href="/login">{t.lg}</Link></div>
        </div>
        <div className="fb">
          <span>{t.cp}</span>
          <span><Link style={{ display: 'inline' }} href="/privacy">{t.pv}</Link> &nbsp; <Link style={{ display: 'inline' }} href="/terms">{t.tm}</Link></span>
        </div>
      </div>
    </footer>
  );
}
