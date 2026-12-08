'use client';
import { useEffect, useState } from 'react';
import { useCart } from '@/lib/cart';
import { useViewer } from '@/lib/viewer';
import type { Priced } from '@/lib/cart-types';

// Asks the server to price the cart (the browser never calculates final prices).
export function useCartPricing(extra: { coupon?: string; shipping?: string } = {}) {
  const { items } = useCart();
  const viewer = useViewer();
  const [data, setData] = useState<Priced | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(false);
  const [n, setN] = useState(0);
  const key = JSON.stringify([items, viewer, extra, n]);
  useEffect(() => {
    if (!items.length) { setData(null); setLoading(false); setErr(false); return; }
    setLoading(true);
    const ac = new AbortController();
    const id = setTimeout(() => {
      fetch('/api/cart', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, viewer, ...extra }), signal: ac.signal })
        .then(r => { if (!r.ok) throw new Error('bad'); return r.json(); })
        .then((d: Priced) => { setData(d); setErr(false); setLoading(false); })
        .catch(e => { if (e.name !== 'AbortError') { setErr(true); setLoading(false); } });
    }, 120);
    return () => { clearTimeout(id); ac.abort(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { items, data, loading, err, retry: () => setN(x => x + 1) };
}
