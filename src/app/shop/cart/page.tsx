import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartView from '@/components/cart/CartView';
import ViewerSwitch from '@/components/shop/ViewerSwitch';

export const metadata: Metadata = { title: 'Cart | Baith Al Hana' };
export default function CartPage() {
  return (<><TopBar /><Header /><main><CartView /></main><Footer /><ViewerSwitch /></>);
}
