// Shared (client-safe) catalogue types and constants.
export const CATS = [
  { slug: 'household', icon: 'house' }, { slug: 'storage', icon: 'box' }, { slug: 'kitchenware', icon: 'pot' },
  { slug: 'home-decor', icon: 'vase' }, { slug: 'textiles', icon: 'cloth' }, { slug: 'garden', icon: 'leaf' },
  { slug: 'gifts', icon: 'gift' }, { slug: 'accessories', icon: 'bag' },
] as const;
export const COLORS = [
  { en: 'Cream', ar: 'كريمي', hex: '#E3D3B8' }, { en: 'Red', ar: 'أحمر', hex: '#B5121B' }, { en: 'Charcoal', ar: 'فحمي', hex: '#4a4244' },
  { en: 'Sand', ar: 'رملي', hex: '#C9AE8A' }, { en: 'Sage', ar: 'أخضر مريمي', hex: '#98AB93' }, { en: 'Blush', ar: 'وردي', hex: '#E5AFA0' },
];
export const BRANDS = ['[Brand A]', '[Brand B]', '[Brand C]', '[Brand D]'];
export const MATS: [string, string][] = [
  ['Bamboo', 'من الخيزران'], ['Ceramic', 'من السيراميك'], ['Cotton', 'من القطن'], ['Steel', 'من الستانلس ستيل'],
  ['Wood', 'من الخشب'], ['Glass', 'من الزجاج'], ['Rattan', 'من الروطان'], ['Linen', 'من الكتان'], ['Metal', 'من المعدن'],
];
export type Tier = { min: number; price: number };
export type Product = {
  id: number; slug: string; sku: string; cat: number; nameEn: string; nameAr: string; brand: number; color: number; mat: number;
  retail: number; old?: number; tiers: Tier[]; stock: number; quoteOnly: boolean; isNew: boolean; best: boolean; hue: number; dims: string;
};
export type Params = Partial<Record<'cat' | 'q' | 'min' | 'max' | 'stock' | 'offer' | 'brand' | 'color' | 'sort' | 'view' | 'page', string>>;
export type Result = { items: Product[]; total: number; page: number; pages: number; catCounts: Record<string, number> };
