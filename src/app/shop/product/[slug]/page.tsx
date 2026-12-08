import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductView from '@/components/shop/ProductView';
import ViewerSwitch from '@/components/shop/ViewerSwitch';
import { getProduct, getRelated } from '@/lib/catalog';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return { title: p ? `${p.nameEn} | Baith Al Hana` : 'Product | Baith Al Hana' };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return (
    <>
      <TopBar /><Header />
      <main><ProductView p={p} related={getRelated(p)} /></main>
      <Footer /><ViewerSwitch />
    </>
  );
}
