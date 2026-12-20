export interface CatalogMetric {
  label: string;
  /** Score out of 100 from the Materials Catalog selection-profile chart. */
  value: number;
}

export interface CatalogSpecRow {
  label: string;
  value: string;
}

export interface ProductCatalogSpec {
  slug: string;
  catalogPage: number;
  catalogTitle: string;
  catalogSubtitle: string;
  metrics: CatalogMetric[];
  specs: CatalogSpecRow[];
}

/**
 * Verified Materials Catalog (کاتالوگ مواد) selection-profile bar charts
 * and technical spec tables for the 6 cleanly extracted product pages.
 */
export const PRODUCT_CATALOG_SPECS: ProductCatalogSpec[] = [
  {
    slug: "pva-film-blowing-granules",
    catalogPage: 2,
    catalogTitle: "کامپاند زیست‌تخریب‌پذیر بر پایه پلی‌وینیل‌الکل",
    catalogSubtitle: "گرانول PVA فیلم‌دمی",
    metrics: [
      { label: "دقت فاصله", value: 43 },
      { label: "حل شدن در آب سرد", value: 94 },
      { label: "حل شدن در آب گرم", value: 69 },
      { label: "مقاومت به پارگی", value: 88 },
      { label: "چاپ‌پذیری", value: 56 },
      { label: "قابلیت سیل (دوخت)", value: 85 },
    ],
    specs: [
      {
        label: "کاربرد",
        value:
          "تولید فیلم محلول شونده - فیلم بسته‌بندی کشاورزی - غلاف تک‌دوز - فیلم پشتیبان گلدوزی",
      },
      { label: "پایه", value: "پلی‌وینیل‌الکل" },
      { label: "درجه هیدرولیز", value: "87 تا 89 درصد" },
      { label: "شاخص جریان مذاب", value: "3 تا 6 گرم بر 10 دقیقه" },
      { label: "دمای ذوب", value: "165 تا 180 درجه سلسیوس" },
      { label: "دمای تولید", value: "180 تا 195 درجه سلسیوس" },
      { label: "شکل", value: "گرانول استوانه‌ای نیمه‌شفاف" },
      { label: "رطوبت هنگام بسته‌بندی", value: "زیر 3 درصد" },
    ],
  },
  {
    slug: "detergent-packaging-pva-film",
    catalogPage: 3,
    catalogTitle: "فیلم محلول در آب بر پایه پلی‌وینیل‌الکل",
    catalogSubtitle: "فیلم بسته‌بندی شوینده",
    metrics: [
      { label: "حل شدن در آب سرد", value: 95 },
      { label: "حل شدن در آب گرم", value: 85 },
      { label: "مقاومت به پارگی", value: 90 },
      { label: "دوخت‌پذیری", value: 95 },
      { label: "شفافیت", value: 80 },
      { label: "سازگاری با شوینده", value: 78 },
    ],
    specs: [
      {
        label: "کاربرد",
        value:
          "بسته‌بندی تک‌دوز مایع لباسشویی - قرص ماشین ظرفشویی - تک‌دوز نرم‌کننده - پاک‌کننده سطوح",
      },
      { label: "ضخامت", value: "35 تا 50 میکرون" },
      { label: "سرعت انحلال", value: "30 تا 60 ثانیه" },
      { label: "دمای ذوب", value: "165 تا 180 درجه سلسیوس" },
      { label: "دمای تولید", value: "180 تا 195 درجه سلسیوس" },
      { label: "رطوبت", value: "کمتر از 5 درصد" },
    ],
  },
  {
    slug: "soluble-seed-tape",
    catalogPage: 6,
    catalogTitle: "فیلم‌های محلول در آب در کشاورزی",
    catalogSubtitle: "نوار بذر محلول",
    metrics: [
      { label: "دقت فاصله", value: 92 },
      { label: "استحکام کششی", value: 84 },
      { label: "حل شدن از آبیاری", value: 94 },
      { label: "مقاومت به پارگی", value: 88 },
      { label: "ضدالکتریسیته ساکن", value: 96 },
      { label: "سازگاری با ماشین", value: 86 },
    ],
    specs: [
      { label: "کاربرد", value: "سبزی برگی، چغندرقند و گل - فضای باز - گلخانه" },
      { label: "عرض نوار", value: "10 تا 30 میلی‌متر" },
      { label: "ضخامت", value: "معمولاً 20 تا 40 میکرون" },
      { label: "فاصله بذر", value: "متناسب با نوع بذر - 1 تا 20 سانتی‌متر" },
      { label: "زمان حل شدن", value: "کمتر از 1 دقیقه در رطوبت" },
      { label: "پنجره زمان", value: "آب تا 10 درجه - 10 دقیقه" },
      { label: "چاپ", value: "جوهر ایمن آب پایه" },
    ],
  },
  {
    slug: "dialysis-hollow-fiber",
    catalogPage: 8,
    catalogTitle: "تجهیزات پزشکی",
    catalogSubtitle: "هموفیلتر دیالیزر",
    metrics: [
      { label: "کلیرانس اوره", value: 95 },
      { label: "کلیرانس کراتینین", value: 92 },
      { label: "تصفیه بتا 2 میکروگلوبین", value: 88 },
      { label: "حفظ آلبومین", value: 96 },
      { label: "سازگاری خون", value: 94 },
    ],
    specs: [
      { label: "کاربرد", value: "همودیالیز - دیالیز حاد و مزمن" },
      { label: "قطر داخلی لوله", value: "200 میکرون" },
      { label: "ضخامت دیواره", value: "30 تا 40 میکرون" },
      { label: "جنس", value: "PES یا PS" },
      { label: "حد جداسازی", value: "10 تا 20 کیلو دالتون" },
      { label: "عمر مفید", value: "یکبار مصرف، استریل با اشعه گاما" },
    ],
  },
  {
    slug: "pipette-tips-filter",
    catalogPage: 12,
    catalogTitle: "تجهیزات آزمایشگاهی",
    catalogSubtitle: "فیلتر سرسمپلر",
    metrics: [
      { label: "جلوگیری از آئروسل", value: 98 },
      { label: "حجم مرده", value: 5 },
      { label: "بازیابی نمونه", value: 88 },
      { label: "آب‌گریزی", value: 95 },
      { label: "رطوبت خودکار", value: 76 },
    ],
    specs: [
      { label: "کاربرد", value: "نوک فیلتردار PCR - کشت سلول - نمونه عفونی" },
      { label: "حفره نامی", value: "10 تا 20 میکرون" },
      { label: "جنس", value: "پلی‌اتیلن UHMW-PE" },
      { label: "رفتار با مایع", value: "آب‌گریز" },
      { label: "عمر مفید", value: "استریل، بدون PCR (آب‌گریز)" },
    ],
  },
  {
    slug: "perfume-wicks",
    catalogPage: 15,
    catalogTitle: "مراقبت از هوا",
    catalogSubtitle: "فتیله عطر",
    metrics: [
      { label: "مویینگی", value: 95 },
      { label: "آزاد کردن بو", value: 86 },
      { label: "کشش بو", value: 88 },
      { label: "پایداری فرم", value: 92 },
      { label: "طول عمر", value: 80 },
    ],
    specs: [
      { label: "کاربرد", value: "خوشبوکننده هوا - عطر - تهویه اتومبیل" },
      { label: "جنس", value: "پلی‌اتیلن PE و پلی‌استر" },
      { label: "تخلخل", value: "30 تا 40 درصد" },
      { label: "شکل", value: "استوانه" },
    ],
  },
];

export function getProductCatalogSpec(slug: string): ProductCatalogSpec | undefined {
  return PRODUCT_CATALOG_SPECS.find((item) => item.slug === slug);
}

export function catalogPreviewSlugs(): string[] {
  return PRODUCT_CATALOG_SPECS.map((item) => item.slug);
}
