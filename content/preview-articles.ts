import porousFilterArticle from "@/content/articles/polymeric-porous-filter-manufacturing.json";
import type { LibraryArticle } from "@/content/article-library";
import type { Locale } from "@/lib/i18n";

/**
 * Articles awaiting review. Preview only: never linked from live pages or listed in the sitemap.
 * The PVA solution-casting article was approved and published at /fa/articles/what-is-pva-solution-casting/;
 * its old preview path now redirects there.
 * Pending: elh's 4th article, polymeric porous filter manufacturing (fa), msg 674.
 */
export const previewArticles: LibraryArticle[] = [
  porousFilterArticle as LibraryArticle,
];

export function previewArticlesFor(locale: Locale): LibraryArticle[] {
  return previewArticles.filter((a) => a.locale === locale);
}

export function getPreviewArticle(
  slug: string,
  locale: Locale,
): LibraryArticle | undefined {
  return previewArticles.find((a) => a.slug === slug && a.locale === locale);
}
