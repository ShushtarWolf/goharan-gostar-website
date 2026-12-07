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
  publishedIso: string;
  locales: Locale[];
  ogImage: string;
  blocks: ArticleBlock[];
};

export const siteArticles: SiteArticle[] = [
  {
    slug: pvaArticle.slug,
    title: pvaArticle.title,
    listTitle: pvaArticle.listTitle,
    seoTitle: pvaArticle.seoTitle,
    metaDescription: pvaArticle.metaDescription,
    categoryFa: pvaArticle.categoryFa,
    publishedIso: pvaArticle.publishedIso,
    locales: [pvaArticle.locale as Locale],
    ogImage: pvaArticle.ogImage,
    blocks: pvaArticle.blocks as ArticleBlock[],
  },
];

export function articlesFor(locale: Locale): SiteArticle[] {
  return siteArticles.filter((a) => a.locales.includes(locale));
}

export function getSiteArticle(slug: string, locale: Locale): SiteArticle | undefined {
  return siteArticles.find((a) => a.slug === slug && a.locales.includes(locale));
}

/** PVA film / soluble products that should surface related reading. */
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

export function relatedArticleSlugForProduct(productSlug: string): string | null {
  return PVA_FILM_PRODUCT_SLUGS.has(productSlug) ? PVA_RELATED_ARTICLE_SLUG : null;
}