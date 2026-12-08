'use client';
import { useSyncExternalStore } from 'react';
let list: number[] = [];
const subs = new Set<() => void>();
if (typeof window !== 'undefined') { try { list = JSON.parse(localStorage.getItem('bh-wish') || '[]'); } catch { list = []; } }
const emit = () => { localStorage.setItem('bh-wish', JSON.stringify(list)); subs.forEach(f => f()); };
const EMPTY: number[] = [];
export function useWishlist() {
  const l = useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => list, () => EMPTY);
  return {
    count: l.length, has: (id: number) => l.includes(id),
    toggle: (id: number) => { list = list.includes(id) ? list.filter(x => x !== id) : [...list, id]; emit(); },
  };
}
