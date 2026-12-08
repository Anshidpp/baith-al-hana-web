import { redirect } from 'next/navigation';
// /shop/products is the same listing as /shop (also maps the old ?category= link)
export default async function Products({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const u = new URLSearchParams();
  Object.entries(sp).forEach(([k, v]) => { if (v) u.set(k === 'category' ? 'cat' : k, v); });
  redirect(`/shop${u.toString() ? `?${u}` : ''}`);
}
