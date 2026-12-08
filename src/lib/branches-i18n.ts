import type { Lang } from './i18n';

// Branches page text. [Square brackets] = placeholder the client must replace. Nothing here is invented company information.
export const BR: Record<Lang, Record<string, string>> = {
  en: {
    home: 'Home', branches: 'Branches', h1a: 'Visit a', h1b: 'branch near you',
    lead: '[Placeholder] One or two sentences about the Baith Al Hana branch network, supplied by the client.',
    srch: 'Search by branch or city', allC: 'All cities', allT: 'All services',
    retail: 'Retail', wholesale: 'Wholesale', pickup: 'Order pickup',
    cnt1: 'branch found', cntN: 'branches found', reset: 'Clear filters',
    emptyT: 'No branches match your search', emptyP: 'Try another city or clear the filters.',
    bn: '[Branch name]', addr: '[Street address]', ph: '[Phone]', hrs: '[Opening hours]',
    call: 'Call', wa: 'WhatsApp', dir: 'Directions', sel: 'Selected branch', view: 'Show on map',
    mapPh: 'Map placeholder: embed the real map here', mapNote: 'Pin positions are for layout only.',
    svcT: 'What every branch offers', svcS: '[Placeholder] Services to be confirmed by the client.',
    s1: 'In-store shopping', s2: 'Wholesale desk', s3: 'Click and collect', s4: 'Delivery support', sd: 'Short description',
    ctaT: 'Cannot visit in person?', ctaP: 'Shop online or talk to our team about wholesale orders.', shop: 'Shop online', contact: 'Contact us',
  },
  ar: {
    home: 'الرئيسية', branches: 'الفروع', h1a: 'زر', h1b: 'أقرب فرع إليك',
    lead: '[نص مؤقت] جملة أو جملتان عن شبكة فروع بيت الحنّاء يقدّمها العميل.',
    srch: 'ابحث باسم الفرع أو المدينة', allC: 'كل المدن', allT: 'كل الخدمات',
    retail: 'تجزئة', wholesale: 'جملة', pickup: 'استلام الطلبات',
    cnt1: 'فرع', cntN: 'فروع', reset: 'مسح التصفية',
    emptyT: 'لا توجد فروع مطابقة لبحثك', emptyP: 'جرّب مدينة أخرى أو امسح التصفية.',
    bn: '[اسم الفرع]', addr: '[عنوان الشارع]', ph: '[الهاتف]', hrs: '[ساعات العمل]',
    call: 'اتصل', wa: 'واتساب', dir: 'الاتجاهات', sel: 'الفرع المحدد', view: 'عرض على الخريطة',
    mapPh: 'مكان الخريطة: تُضاف الخريطة الحقيقية هنا', mapNote: 'مواقع الدبابيس للتصميم فقط.',
    svcT: 'ما يقدمه كل فرع', svcS: '[نص مؤقت] تُؤكَّد الخدمات من العميل.',
    s1: 'التسوّق داخل المتجر', s2: 'مكتب الجملة', s3: 'اطلب واستلم', s4: 'دعم التوصيل', sd: 'وصف مختصر',
    ctaT: 'لا تستطيع الزيارة؟', ctaP: 'تسوّق أونلاين أو تحدّث مع فريقنا عن طلبات الجملة.', shop: 'تسوّق أونلاين', contact: 'اتصل بنا',
  },
};
