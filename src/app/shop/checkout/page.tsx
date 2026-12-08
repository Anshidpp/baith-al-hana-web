import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CheckoutView from '@/components/cart/CheckoutView';
import ViewerSwitch from '@/components/shop/ViewerSwitch';

export const metadata: Metadata = { title: 'Checkout | Baith Al Hana' };
export default function CheckoutPage() {
  return (<><TopBar /><Header /><main><CheckoutView /></main><Footer /><ViewerSwitch /></>);
}
