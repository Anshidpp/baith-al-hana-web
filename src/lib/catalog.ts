// SAMPLE DATA + query layer (server side). Replace getProducts/getProduct/getRelated with calls to the real REST API.
// It mimics the API contract: filtering, sorting and pagination all happen here, never in the browser.
import { CATS, MATS, COLORS, BRANDS, Product, Params, Result } from './catalog-meta';

const NOUNS: [string, string][][] = [
  [['Laundry basket', 'سلة غسيل'], ['Waste bin', 'سلة مهملات'], ['Drying rack', 'حامل تجفيف'], ['Hanger set', 'طقم علّاقات'], ['Dustpan set', 'مجرفة وفرشاة']],
  [['Storage box', 'صندوق تخزين'], ['Shelf organizer', 'منظم رفوف'], ['Drawer divider', 'فاصل أدراج'], ['Shoe rack', 'رف أحذية'], ['Storage basket', 'سلة تخزين'], ['Hanging organizer', 'منظم معلّق']],
  [['Cooking pot', 'قدر طبخ'], ['Frying pan', 'مقلاة'], ['Utensil set', 'طقم أدوات مطبخ'], ['Chopping board', 'لوح تقطيع'], ['Mixing bowl set', 'طقم أوعية خلط'], ['Serving tray', 'صينية تقديم'], ['Dish rack', 'حامل أطباق']],
  [['Table vase', 'مزهرية طاولة'], ['Wall mirror', 'مرآة جدارية'], ['Photo frame', 'إطار صور'], ['Candle holder', 'حامل شموع'], ['Decorative tray', 'صينية ديكور'], ['Wall clock', 'ساعة جدارية']],
  [['Cushion cover', 'غطاء وسادة'], ['Bath towel', 'منشفة حمام'], ['Bed sheet set', 'طقم ملاءات'], ['Table runner', 'مفرش طاولة'], ['Throw blanket', 'بطانية'], ['Curtain panel', 'ستارة']],
  [['Plant pot', 'أصيص نباتات'], ['Garden stool', 'مقعد حديقة'], ['Watering can', 'رشاش ري'], ['Planter box', 'صندوق زراعة'], ['Garden lantern', 'فانوس حديقة'], ['Outdoor mat', 'سجادة خارجية']],
  [['Gift box', 'علبة هدايا'], ['Keepsake box', 'صندوق ذكريات'], ['Photo album', 'ألبوم صور'], ['Desk organizer', 'منظم مكتب'], ['Scented candle', 'شمعة معطرة'], ['Decor figurine', 'تمثال ديكور']],
  [['Tote bag', 'حقيبة قماشية'], ['Travel pouch', 'حقيبة سفر صغيرة'], ['Key holder', 'حامل مفاتيح'], ['Umbrella', 'مظلة'], ['Wallet', 'محفظة'], ['Scarf', 'وشاح']],
];

function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const r2 = (n: number) => Math.round(n * 100) / 100;

let ALL: Product[] | null = null;
function all(): Product[] {
  if (ALL) return ALL;
  const r = rng(20260101);
  ALL = Array.from({ length: 2048 }, (_, i) => {
    const id = i + 1, cat = i % 8, ni = Math.floor(r() * NOUNS[cat].length), mat = Math.floor(r() * MATS.length);
    const raw = 8 + r() * r() * 400, retail = raw > 100 ? Math.round(raw) : Math.round(raw * 2) / 2;
    const nameEn = `${MATS[mat][0]} ${NOUNS[cat][ni][0].toLowerCase()}`.replace(/^./, c => c.toUpperCase());
    const hasOld = r() < 0.15;
    const stockRoll = r();
    return {
      id, cat, mat, retail, slug: `${slugify(nameEn)}-${id}`,
      sku: `BH-${CATS[cat].slug.slice(0, 3).toUpperCase()}-${String(id).padStart(4, '0')}`,
      nameEn, nameAr: `${NOUNS[cat][ni][1]} ${MATS[mat][1]}`,
      brand: Math.floor(r() * BRANDS.length), color: Math.floor(r() * COLORS.length),
      old: hasOld ? Math.round(retail * 1.25) : undefined,
      tiers: [{ min: 1, price: r2(retail * 0.92) }, { min: 10, price: r2(retail * 0.84) }, { min: 50, price: r2(retail * 0.74) }],
      stock: stockRoll < 0.08 ? 0 : stockRoll < 0.18 ? Math.floor(r() * 9) + 1 : 10 + Math.floor(r() * 490),
      quoteOnly: id % 29 === 0, isNew: id > 1980, best: id % 17 === 0, hue: Math.floor(r() * 100),
      dims: `${20 + Math.floor(r() * 60)} × ${15 + Math.floor(r() * 45)} cm`,
    };
  });
  return ALL;
}

export function getProducts(p: Params): Result {
  const size = 24, q = (p.q ?? '').trim().toLowerCase();
  const num = (v?: string) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined);
  const min = num(p.min), max = num(p.max), brand = num(p.brand), color = num(p.color);
  const base = all().filter(x =>
    (!q || x.nameEn.toLowerCase().includes(q) || x.nameAr.includes(q) || x.sku.toLowerCase().includes(q)) &&
    (min === undefined || x.retail >= min) && (max === undefined || x.retail <= max) &&
    (p.stock !== '1' || x.stock > 0) && (p.offer !== '1' || !!x.old) &&
    (brand === undefined || x.brand === brand) && (color === undefined || x.color === color));
  const catCounts: Record<string, number> = {};
  CATS.forEach((c, i) => { catCounts[c.slug] = base.filter(x => x.cat === i).length; });
  const ci = CATS.findIndex(c => c.slug === p.cat);
  let list = ci >= 0 ? base.filter(x => x.cat === ci) : base.slice();
  const sort = p.sort ?? 'rel';
  if (sort === 'low') list.sort((a, b) => a.retail - b.retail);
  else if (sort === 'high') list.sort((a, b) => b.retail - a.retail);
  else if (sort === 'new') list.sort((a, b) => b.id - a.id);
  else list = list.sort((a, b) => Number(b.best) - Number(a.best) || a.id - b.id);
  const total = list.length, pages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(Math.max(1, num(p.page) ?? 1), pages);
  return { items: list.slice((page - 1) * size, page * size), total, page, pages, catCounts };
}
export function getProduct(slug: string): Product | undefined {
  const m = slug.match(/-(\d+)$/);
  return m ? all()[Number(m[1]) - 1] : undefined;
}
export function getRelated(p: Product, n = 4): Product[] {
  const same = all().filter(x => x.cat === p.cat && x.id !== p.id);
  const off = (p.id * 7) % same.length;
  return Array.from({ length: n }, (_, i) => same[(off + i) % same.length]);
}
export const getById = (id: number): Product | undefined => all()[id - 1];
