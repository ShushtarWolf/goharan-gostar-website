import type { Localized } from "@/lib/i18n";

export const ui = {
  brand: "GXPORE",
  company: {
    fa: "گوهران گستر نادین",
    en: "Goharan Gostar Nadin",
  } satisfies Localized<string>,
  nav: {
    home: { fa: "خانه", en: "Home" },
    products: { fa: "محصولات", en: "Products" },
    industries: { fa: "صنایع", en: "Industries" },
    applications: { fa: "کاربردها", en: "Applications" },
    about: { fa: "درباره ما", en: "About" },
    contact: { fa: "تماس", en: "Contact" },
    catalogs: { fa: "کاتالوگ‌ها", en: "Catalogs" },
    faq: { fa: "سوالات متداول", en: "FAQ" },
    career: { fa: "فرصت‌های شغلی", en: "Careers" },
    responsibility: { fa: "مسئولیت ما", en: "Responsibility" },
    material: { fa: "پلاستیک متخلخل", en: "Porous plastic" },
  } satisfies Record<string, Localized<string>>,
  navMain: {
    about: { fa: "درباره ما", en: "About us" },
    departments: { fa: "دپارتمان‌ها", en: "Departments" },
    applications: { fa: "کاربردها", en: "Applications" },
    knowledge: { fa: "پایگاه دانش", en: "Knowledge base" },
    contact: { fa: "تماس با ما", en: "Contact us" },
  } satisfies Record<string, Localized<string>>,
  navMainShort: {
    about: { fa: "درباره ما", en: "About" },
    departments: { fa: "دپارتمان‌ها", en: "Depts." },
    applications: { fa: "کاربردها", en: "Uses" },
    knowledge: { fa: "پایگاه دانش", en: "Knowledge" },
    contact: { fa: "تماس با ما", en: "Contact" },
  } satisfies Record<string, Localized<string>>,
  footerNav: {
    news: { fa: "اخبار", en: "News" },
    articles: { fa: "مقالات", en: "Articles" },
    knowledge: { fa: "پایگاه دانش", en: "Knowledge base" },
    products: { fa: "محصولات", en: "Products" },
    departments: { fa: "دپارتمان‌ها", en: "Departments" },
    careers: { fa: "فرصت‌های شغلی", en: "Careers" },
  } satisfies Record<string, Localized<string>>,
  footerContact: {
    heading: { fa: "تماس با ما", en: "Contact" },
    headOffice: {
      fa: "دفتر مرکزی: قیطریه، بلوار اندرزگو، پلاک ۱۰۴، واحد ۲",
      en: "Head office: Gheytarieh, Andarzgoo Blvd., No. 104, Unit 2",
    },
    factory: {
      fa: "کارخانه: شهرک صنعتی شمس‌آباد، بلوار خیام، کنارگذر اتوماتیک یاران، خیابان اول، پلاک ۱۵",
      en: "Factory: Shamsabad Industrial Town, Khayyam Blvd., Yaran Automatic Bypass, 1st Street, No. 15",
    },
    turkey: {
      fa: "دفتر ترکیه: استانبول",
      en: "Turkey office: Istanbul",
    },
    phonesIran: ["+989108108966", "+989129309178", "+982191309167"],
    linkedin: {
      url: "https://www.linkedin.com/company/goharan-gostar-nadin/",
      label: { fa: "لینکدین", en: "LinkedIn" },
    },
    social: {
      linkedin: { fa: "لینکدین", en: "LinkedIn" },
      phone: { fa: "تماس تلفنی", en: "Call" },
      whatsapp: { fa: "واتساپ", en: "WhatsApp" },
    },
  },
  navShort: {
    products: { fa: "محصولات", en: "Products" },
    applications: { fa: "کاربردها", en: "Uses" },
    about: { fa: "درباره", en: "About" },
    contact: { fa: "تماس", en: "Contact" },
  } satisfies Record<string, Localized<string>>,
  industriesPage: {
    title: { fa: "صنایع", en: "Industries" },
    subtitle: {
      fa: "ده حوزهٔ کاربرد از کاتالوگ رسمی GXPORE — بدون نمایش قیمت.",
      en: "Ten application fields from the official GXPORE catalog — prices are not shown.",
    },
    all: { fa: "همه صنایع", en: "All industries" },
    productCount: { fa: "محصول", en: "products" },
  },
  productsPage: {
    title: { fa: "محصولات", en: "Products" },
    all: { fa: "همه", en: "All" },
    empty: {
      fa: "محصولی در این گروه نیست.",
      en: "No products in this group.",
    },
  },
  productDetail: {
    intro: { fa: "معرفی", en: "Introduction" },
    features: { fa: "ویژگی‌ها", en: "Features" },
    specs: { fa: "مشخصات فنی", en: "Technical Specifications" },
    placeholderNote: {
      fa: "جدول مشخصات به‌زودی با داده‌های نهایی به‌روزرسانی می‌شود.",
      en: "The specifications table will be updated with final data soon.",
    },
    back: { fa: "بازگشت به محصولات", en: "Back to products" },
    relatedArticle: {
      fa: "مطالعهٔ مرتبط: پلی وینیل الکل و فیلم محلول در آب",
      en: "Related reading: PVA and water-soluble film",
    },
    imageCredit: {
      fa: "اعتبار تصویر",
      en: "Image credit",
    },
  },
  contact: {
    title: { fa: "تماس با ما", en: "Contact Us" },
    iran: {
      fa: "دفتر ایران: قیطریه، بلوار اندرزگو، پلاک ۱۰۴، واحد ۲",
      en: "Iran Office: Gheytarieh, Andarzgoo Blvd., No. 104, Unit 2",
    },
    turkey: {
      fa: "دفتر ترکیه: استانبول",
      en: "Turkey Office: Istanbul",
    },
    phoneIran: "+989129309178",
    phoneTurkey: "00905377067466",
    email: "info@goharangostar.com",
  },
  ctaContact: {
    fa: "تماس با ما",
    en: "Contact us",
  },
  footer: {
    fa: "© گوهران گستر نادین · GXPORE",
    en: "© Goharan Gostar Nadin · GXPORE",
  },
} as const;
