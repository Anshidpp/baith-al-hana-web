import type { Address } from './cart-types';
// Shared by the browser (instant feedback) and the server (the real check). Returns error CODES; the UI translates them.
export function validateAddress(a: Partial<Address>, delivery: string): Record<string, string> {
  const e: Record<string, string> = {};
  const need = (k: keyof Address) => { if (!String(a[k] ?? '').trim()) e[k] = 'required'; };
  need('email'); need('phone'); need('name');
  if (!e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email))) e.email = 'email';
  if (!e.phone && !/^(\+?966|0)?5\d{8}$/.test(String(a.phone).replace(/[\s-]/g, ''))) e.phone = 'phone';
  if (delivery !== 'pickup') {
    need('city'); need('district'); need('street'); need('building');
    if (a.postal && !/^\d{5}$/.test(String(a.postal))) e.postal = 'postal';
  }
  return e;
}
