import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShopListing from '@/components/shop/ShopListing';
import ViewerSwitch from '@/components/shop/ViewerSwitch';
import { getProducts } from '@/lib/catalog';
import type { Params } from '@/lib/catalog-meta';

export const metadata: Metadata = { title: 'Shop | Baith Al Hana' };
const KEYS = ['cat', 'q', 'min', 'max', 'stock', 'offer', 'brand', 'color', 'sort', 'view', 'page'] as const;

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const params: Params = {};
  KEYS.forEach(k => { const v = sp[k]; const s = Array.isArray(v) ? v[0] : v; if (s) params[k] = s; });
  const result = getProducts(params);   // server-side filter + sort + pagination (24 per page)
  return (
    <>
      <TopBar /><Header />
      <main><ShopListing result={result} params={params} /></main>
      <Footer /><ViewerSwitch />
    </>
  );
}
