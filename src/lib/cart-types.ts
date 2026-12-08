import type { Product } from './catalog-meta';
export type CartItem = { id: number; qty: number; color: number };
export type CartReq = { items: CartItem[]; viewer: string; coupon?: string; shipping?: string };
export type PricedLine = {
  id: number; color: number; qty: number; unit: number; line: number; retail: number; tierIdx: number;
  capped: boolean; unavailable: boolean; product: Product; next?: { need: number; price: number };
};
export type Priced = {
  lines: PricedLine[]; count: number; subtotal: number; discount: number; couponOk: boolean | null;
  shipping: number; shippingId: string; methods: { id: string; fee: number }[];
  vat: number; total: number; freeLeft: number; savings: number; viewer: string;
};
export type Address = { email: string; phone: string; name: string; city: string; district: string; street: string; building: string; postal: string };
