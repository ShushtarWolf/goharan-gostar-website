import type { Localized } from "@/lib/i18n";

export const homeExtra = {
  collab: {
    eyebrow: { fa: "مشاورهٔ مهندسی", en: "Engineering consulting" } satisfies Localized<string>,
    title: { fa: "چگونه با ما همکاری کنید", en: "How to work with us" } satisfies Localized<string>,
    lead: {
      fa: "برای دریافت مشاورهٔ مهندسی در زمینهٔ قطعات متخلخل، فیلتراسیون و فیلم‌های PVA با ما در ارتباط باشید.",
      en: "Get in touch for engineering consulting on porous parts, filtration, and PVA films.",
    } satisfies Localized<string>,
    steps: [
      {
        title: { fa: "نیاز خود را بفرستید", en: "Send us your need" },
        body: {
          fa: "کاربرد و شرایط کار محصول را از طریق تلفن یا ایمیل برای ما توضیح دهید.",
          en: "Describe the application and operating conditions by phone or email.",
        },
      },
      {
        title: { fa: "بررسی مهندسی", en: "Engineering review" },
        body: {
          fa: "تیم ما نیاز را تحلیل می‌کند و مواد و ساختار مناسب را پیشنهاد می‌دهد.",
          en: "Our team analyzes the need and proposes a suitable material and structure.",
        },
      },
      {
        title: { fa: "نمونه‌سازی و ارزیابی", en: "Prototyping and evaluation" },
        body: {
          fa: "عملکرد محصول در شرایط واقعی ارزیابی می‌شود تا راهکار نهایی مشخص شود.",
          en: "Performance is evaluated in real conditions to settle on the final solution.",
        },
      },
    ] satisfies { title: Localized<string>; body: Localized<string> }[],
    cta: { fa: "تماس با ما", en: "Contact us" } satisfies Localized<string>,
  },
  articles: {
    eyebrow: { fa: "پایگاه دانش", en: "Knowledge base" } satisfies Localized<string>,
    title: { fa: "مقالات و یادداشت‌های فنی", en: "Articles and technical notes" } satisfies Localized<string>,
    body: {
      fa: "مقالات و یادداشت‌های فنی در پایگاه دانش گردآوری می‌شود. تا انتشار نخستین مطلب، می‌توانید راهنماهای موجود را در پایگاه دانش ببینید.",
      en: "Articles and technical notes are collected in the knowledge base. Until the first article is published, you can browse the existing guides there.",
    } satisfies Localized<string>,
    cta: { fa: "ورود به پایگاه دانش", en: "Open the knowledge base" } satisfies Localized<string>,
  },
  abadis: {
    eyebrow: { fa: "کاربردهای پزشکی", en: "Medical use" } satisfies Localized<string>,
    title: {
      fa: "همکاری با آبادیس در کاربردهای پزشکی",
      en: "Working with Abadis for medical use",
    } satisfies Localized<string>,
    body: {
      fa: "فروش محصولات با کاربرد پزشکی از طریق شرکت آبادیس مد انجام می‌شود.",
      en: "Sales of products for medical use go through Abadis Med.",
    } satisfies Localized<string>,
    cta: { fa: "ورود به abadis-med.com", en: "Visit abadis-med.com" } satisfies Localized<string>,
    url: "https://abadis-med.com",
  },
};
