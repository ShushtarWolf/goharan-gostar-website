import porousFiltersArticle from "@/content/porous-filters-article.json";
import type { Locale } from "@/lib/i18n";

export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "sources"; items: { label: string; href: string }[] };

export type KnowledgeArticle = {
  slug: string;
  title: string;
  listTitle: string;
  locales: Locale[];
  blocks: ArticleBlock[];
};

export type NewsItem = {
  slug: string;
  title: string;
  dateFa: string;
  dateIso: string;
  locales: Locale[];
  cover: string;
  coverAlt: string;
  body: string[];
};

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    slug: porousFiltersArticle.slug,
    title: porousFiltersArticle.title,
    listTitle: porousFiltersArticle.listTitle,
    locales: ["fa"],
    blocks: porousFiltersArticle.blocks as ArticleBlock[],
  },
];

export const newsItems: NewsItem[] = [
  {
    slug: "gxpore-abadis-exclusive-sales",
    title:
      "قرارداد همکاری بلندمدت GXPORE و آبادیس برای فروش انحصاری محصولات با کاربرد پزشکی",
    dateFa: "۲۰ اردیبهشت ۱۴۰۰",
    dateIso: "2021-05-10",
    locales: ["fa"],
    cover: "/news/gxpore-abadis-exclusive-sales.webp",
    coverAlt: "دست‌دادن نمایندگان GXPORE و آبادیس روی میز قرارداد، با محصولات با کاربرد پزشکی",
    body: [
      "شرکت گوهران گستر نادین (GXPORE) و شرکت مخازن طبی آبادیس در اردیبهشت ۱۴۰۰ قرارداد همکاری بلندمدتی را برای فروش انحصاری سه محصول با کاربرد پزشکی و همکاری در زمینه فناوری، دانش فنی و تحقیق و توسعه امضا کردند.",
      "فروش انحصاری فیلتر کیسه ساکشن، فیلتر دیالیز و کیسه لاندری زیست‌تخریب‌پذیر بخش تجاری این قرارداد را تشکیل می‌دهد. دامنه کاربرد این محصولات از فیلتراسیون در تجهیزات ساکشن و دیالیز تا جمع‌آوری و جابه‌جایی منسوجات در مراکز درمانی را در بر می‌گیرد.",
      "در بخش فنی قرارداد، دو شرکت برای تبادل دانش فنی، همکاری در توسعه فناوری و اجرای پروژه‌های مشترک تحقیق و توسعه توافق کردند. این همکاری، تخصص GXPORE در فیلتراسیون و مواد پلیمری را با تجربه آبادیس در طراحی، تولید و عرضه تجهیزات پزشکی پیوند می‌دهد. هدف از این همکاری، بهبود محصولات موجود و توسعه محصولاتی متناسب با نیاز تولیدکنندگان تجهیزات پزشکی و مراکز درمانی است.",
    ],
  },
];

export function articlesFor(locale: Locale): KnowledgeArticle[] {
  return knowledgeArticles.filter((item) => item.locales.includes(locale));
}

export function getArticle(slug: string, locale: Locale): KnowledgeArticle | undefined {
  return knowledgeArticles.find(
    (item) => item.slug === slug && item.locales.includes(locale),
  );
}

export function newsFor(locale: Locale): NewsItem[] {
  return newsItems.filter((item) => item.locales.includes(locale));
}

export function getNews(slug: string, locale: Locale): NewsItem | undefined {
  return newsItems.find((item) => item.slug === slug && item.locales.includes(locale));
}
