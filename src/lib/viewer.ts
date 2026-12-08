'use client';
import { useSyncExternalStore } from 'react';
// DESIGN PREVIEW ONLY: lets the client see the 4 pricing experiences. In production the SERVER decides
// what a user may see and never sends wholesale prices to unauthorised sessions.
export type Viewer = 'guest' | 'retail' | 'pending' | 'approved';
let v: Viewer = 'guest';
const subs = new Set<() => void>();
if (typeof window !== 'undefined') { const s = localStorage.getItem('bh-viewer') as Viewer | null; if (s) v = s; }
export const setViewer = (x: Viewer) => { v = x; localStorage.setItem('bh-viewer', x); subs.forEach(f => f()); };
export const useViewer = (): Viewer =>
  useSyncExternalStore(cb => { subs.add(cb); return () => { subs.delete(cb); }; }, () => v, () => 'guest' as Viewer);
