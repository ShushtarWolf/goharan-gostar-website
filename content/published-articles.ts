import castingArticle from "@/content/articles/what-is-pva-solution-casting.json";
import porousFilterArticle from "@/content/articles/polymeric-porous-filter-manufacturing.json";
import laundryBagArticle from "@/content/articles/water-soluble-laundry-bag.json";
import filterMaterialArticle from "@/content/articles/porous-polymer-filter-material-selection.json";
import pvaFilmProductionArticle from "@/content/articles/pva-water-soluble-film-casting-process.json";
import type { LibraryArticle } from "@/content/article-library";
import type { Locale } from "@/lib/i18n";

/** Approved articles built with the reusable article template (content/articles/*.json). */
export const publishedLibraryArticles: LibraryArticle[] = [
  pvaFilmProductionArticle as LibraryArticle,
  filterMaterialArticle as LibraryArticle,
  laundryBagArticle as LibraryArticle,
  porousFilterArticle as LibraryArticle,
  castingArticle as LibraryArticle,
];

export function publishedLibraryArticlesFor(locale: Locale): LibraryArticle[] {
  return publishedLibraryArticles.filter((a) => a.locale === locale);
}

export function getPublishedLibraryArticle(
  slug: string,
  locale: Locale,
): LibraryArticle | undefined {
  return publishedLibraryArticles.find(
    (a) => a.slug === slug && a.locale === locale,
  );
}

/** Listing label: title plus subtitle, as in the source document. */
export function libraryListTitle(article: LibraryArticle): string {
  return article.subtitle
    ? `${article.title} ${article.subtitle}`
    : article.title;
}
