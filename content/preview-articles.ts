import castingArticle from "@/content/articles/what-is-pva-solution-casting.json";
import type { LibraryArticle } from "@/content/article-library";
import type { Locale } from "@/lib/i18n";

/** Articles awaiting review. Preview only: never linked from live pages or listed in the sitemap. */
export const previewArticles: LibraryArticle[] = [
  castingArticle as LibraryArticle,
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
