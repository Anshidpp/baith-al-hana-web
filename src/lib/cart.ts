'use client';
import { useEffect, useState, useSyncExternalStore } from 'react';
import type { CartItem } from './cart-types';
import { fly } from './fly';

let items: CartItem[] = [];
const subs = new Set<() => void>();
if (typeof window !== 'undefined') { try { items = JSON.parse(localStorage.getItem('bh-cart') || '[]'); } catch { items = []; } }
const emit = () => { localStorage.setItem('bh-cart', JSON.stringify(items)); subs.forEach(f => f()); };
const EMPTY: CartItem[] = [];

export function useCart() {
  const l = useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => items, () => EMPTY);
  return { items: l, count: l.reduce((a, i) => a + i.qty, 0) };
}
export function cartAdd(id: number, qty = 1, color = 0) {
  const f = items.find(i => i.id === id && i.color === color);
  items = f ? items.map(i => (i === f ? { ...i, qty: Math.min(999, i.qty + qty) } : i)) : [...items, { id, qty, color }];
  emit();
}
export function cartSet(id: number, color: number, qty: number) {
  items = items.map(i => (i.id === id && i.color === color ? { ...i, qty: Math.max(1, Math.min(999, qty)) } : i)); emit();
}
export function cartRemove(id: number, color: number) { items = items.filter(i => !(i.id === id && i.color === color)); emit(); }
export function cartClear() { items = []; emit(); }
export const openCart = () => window.dispatchEvent(new Event('bh-open-cart'));
/** Plays the pluck-and-fly animation (lib/fly.ts); the item is added and the mini cart opens when it lands in the header cart. */
export function addAndOpen(from: Element, id: number, qty = 1, color = 0) {
  fly(from, () => { cartAdd(id, qty, color); setTimeout(openCart, 450); });
}
export const getCoupon = () => (typeof window === 'undefined' ? '' : sessionStorage.getItem('bh-coupon') || '');
export const setCoupon = (c: string) => sessionStorage.setItem('bh-coupon', c);
export function useMounted() { const [m, s] = useState(false); useEffect(() => s(true), []); return m; }
