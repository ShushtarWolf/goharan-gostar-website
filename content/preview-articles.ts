import type { LibraryArticle } from "@/content/article-library";
import type { Locale } from "@/lib/i18n";

/**
 * Articles awaiting review. Preview only: never linked from live pages or listed in the sitemap.
 * The PVA solution-casting article was approved and published at /fa/articles/what-is-pva-solution-casting/;
 * its old preview path now redirects there.
 * Elh's 4th article, polymeric porous filter manufacturing (fa), was approved and published at
 * /fa/articles/polymeric-porous-filter-manufacturing/; its old preview path now redirects there.
 * Elh's 5th article, water-soluble laundry bag (fa), was approved and published at
 * /fa/articles/water-soluble-laundry-bag/; its preview path was removed (404).
 * Elh's 6th article, porous polymer filter material selection (fa), was approved and published at
 * /fa/articles/porous-polymer-filter-material-selection/; its preview path was removed (404).
 * Elh's 7th article, PVA water-soluble film casting process (fa), was approved and published at
 * /fa/articles/pva-water-soluble-film-casting-process/; its preview path was removed (404).
 */
export const previewArticles: LibraryArticle[] = [];

export function previewArticlesFor(locale: Locale): LibraryArticle[] {
  return previewArticles.filter((a) => a.locale === locale);
}

export function getPreviewArticle(
  slug: string,
  locale: Locale,
): LibraryArticle | undefined {
  return previewArticles.find((a) => a.slug === slug && a.locale === locale);
}
