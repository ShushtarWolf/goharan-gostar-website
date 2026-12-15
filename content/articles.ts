import filterShapesArticle from "@/content/disc-plug-or-cartridge-filter-article.json";
import pvaArticle from "@/content/pva-water-soluble-film-article.json";
import type { ArticleBlock } from "@/content/editorial";
import type { Locale } from "@/lib/i18n";

export type SiteArticle = {
  slug: string;
  title: string;
  listTitle: string;
  seoTitle: string;
  metaDescription: string;
  categoryFa: string;
  tagsFa?: string[];
  publishedIso: string;
  locales: Locale[];
  ogImage: string;
  blocks: ArticleBlock[];
};

export type RelatedArticleLink = {
  slug: string;
  labelFa: string;
};

function toSiteArticle(raw: {
  slug: string;
  title: string;
  listTitle: string;
  seoTitle: string;
  metaDescription: string;
  categoryFa: string;
  tagsFa?: string[];
  publishedIso: string;
  locale: string;
  ogImage: string;
  blocks: ArticleBlock[];
}): SiteArticle {
  return {
    slug: raw.slug,
    title: raw.title,
    listTitle: raw.listTitle,
    seoTitle: raw.seoTitle,
    metaDescription: raw.metaDescription,
    categoryFa: raw.categoryFa,
    tagsFa: raw.tagsFa,
    publishedIso: raw.publishedIso,
    locales: [raw.locale as Locale],
    ogImage: raw.ogImage,
    blocks: raw.blocks,
  };
}

export const siteArticles: SiteArticle[] = [
  toSiteArticle(pvaArticle as Parameters<typeof toSiteArticle>[0]),
  toSiteArticle(filterShapesArticle as Parameters<typeof toSiteArticle>[0]),
];

export function articlesFor(locale: Locale): SiteArticle[] {
  return siteArticles.filter((a) => a.locales.includes(locale));
}

export function getSiteArticle(slug: string, locale: Locale): SiteArticle | undefined {
  return siteArticles.find((a) => a.slug === slug && a.locales.includes(locale));
}

export const PVA_RELATED_ARTICLE_SLUG = "what-is-pva-water-soluble-film";

export const PVA_FILM_PRODUCT_SLUGS = new Set([
  "agricultural-pva-packaging-film",
  "detergent-packaging-pva-film",
  "embroidery-soluble-film",
  "pva-extrusion-granules",
  "pva-film-blowing-granules",
  "pva-shrink-wrap-film",
  "soluble-seed-tape",
]);

export const FILTER_SHAPES_ARTICLE_SLUG = "disc-plug-or-cartridge-filter";

/** Porous-polymer filter products where disc / plug / cartridge geometry matters. */
export const FILTER_SHAPES_PRODUCT_SLUGS = new Set([
  "carbon-block-pre-filters",
  "dialysis-filter",
  "dissolution-filters",
  "hydrophilic-frits",
  "hydrophobic-frits",
  "nebulizer-filters-and-vents",
  "oxygen-humidifier-bottle-filter",
  "pipette-cone-filters",
  "pipette-tips-filter",
  "pneumatic-filters",
  "pneumatic-silencer",
  "polypropylene-fiber-frits",
  "profile-ii-filters",
  "serological-pipette-filters",
  "sintered-filter-cartridge",
  "sintered-porous-metal-filter-disc-20-micron",
  "sterile-syringe-filters",
  "stopper-valve-filter",
  "syringe-filters",
]);

const PVA_RELATED_LABEL =
  "مطالعهٔ مرتبط: پلی وینیل الکل و فیلم محلول در آب";
const FILTER_SHAPES_RELATED_LABEL =
  "مطالعهٔ مرتبط: فیلتر دیسکی، پلاگ یا کاتریج";

export function relatedArticlesForProduct(
  productSlug: string,
  locale: Locale,
): RelatedArticleLink[] {
  if (locale !== "fa") return [];
  const links: RelatedArticleLink[] = [];
  if (PVA_FILM_PRODUCT_SLUGS.has(productSlug)) {
    links.push({ slug: PVA_RELATED_ARTICLE_SLUG, labelFa: PVA_RELATED_LABEL });
  }
  if (FILTER_SHAPES_PRODUCT_SLUGS.has(productSlug)) {
    links.push({
      slug: FILTER_SHAPES_ARTICLE_SLUG,
      labelFa: FILTER_SHAPES_RELATED_LABEL,
    });
  }
  return links;
}