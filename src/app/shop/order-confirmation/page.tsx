import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConfirmationView from '@/components/cart/ConfirmationView';

export const metadata: Metadata = { title: 'Order confirmed | Baith Al Hana' };
export default function ConfirmationPage() {
  return (<><TopBar /><Header /><main><ConfirmationView /></main><Footer /></>);
}
