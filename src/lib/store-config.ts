// SAMPLE CONFIGURATION. The client has NOT confirmed payment providers, shipping providers, fees, VAT handling or service areas.
// Everything here is meant to be edited (later: loaded from the admin Settings module).
export const CFG = {
  vatRate: 0.15,              // [ASSUMPTION] prices include VAT
  pricesIncludeVat: true,
  freeOver: 300,              // [SAMPLE] free standard delivery threshold (SAR)
  coupon: { code: 'SAMPLE10', rate: 0.1 },   // [SAMPLE] demo promo code
  shipping: [                 // [SAMPLE] providers/fees to be confirmed
    { id: 'standard', fee: 25, free: true },
    { id: 'express', fee: 45, free: false },
    { id: 'pickup', fee: 0, free: false },
  ],
  payment: [                  // enable / disable per client decision
    { id: 'online', enabled: true, wholesaleOnly: false },
    { id: 'cod', enabled: true, wholesaleOnly: false },
    { id: 'quote', enabled: true, wholesaleOnly: true },
  ],
  cities: [                   // [PLACEHOLDER] service areas to be confirmed
    { en: 'Riyadh', ar: 'الرياض' }, { en: 'Jeddah', ar: 'جدة' }, { en: 'Makkah', ar: 'مكة المكرمة' }, { en: 'Madinah', ar: 'المدينة المنورة' },
    { en: 'Dammam', ar: 'الدمام' }, { en: 'Khobar', ar: 'الخبر' }, { en: 'Taif', ar: 'الطائف' }, { en: 'Abha', ar: 'أبها' },
  ],
};
