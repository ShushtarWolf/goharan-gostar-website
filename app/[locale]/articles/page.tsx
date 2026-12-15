import InnerMarkdownPage from "@/components/content/InnerMarkdownPage";
import TransitionLink from "@/components/motion/TransitionLink";
import { typo } from "@/components/layout/typography";
import { articlesFor } from "@/content/articles";
import {
  libraryListTitle,
  publishedLibraryArticlesFor,
} from "@/content/published-articles";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const EMPTY: { fa: string; en: string } = {
  fa: "هنوز مقاله‌ای منتشر نشده است.",
  en: "No articles have been published yet.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  return {
    title:
      locale === "fa"
        ? `مقالات علمی و آموزشی | ${ui.brand}`
        : `Articles | ${ui.brand}`,
    description:
      locale === "fa"
        ? "مقالات تخصصی گوهران گستر نادین درباره فیلم محلول در آب، PVA و فناوری‌های مرتبط."
        : "GXPORE technical articles.",
  };
}

export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const articles = articlesFor(locale);
  const libraryArticles = publishedLibraryArticlesFor(locale);

  const title = locale === "fa" ? "مقالات" : "Articles";
  const eyebrow = locale === "fa" ? "علمی و آموزشی" : ui.brand;

  return (
    <InnerMarkdownPage title={title} eyebrow={eyebrow}>
      {articles.length === 0 && libraryArticles.length === 0 ? (
        <p>{t(EMPTY, locale)}</p>
      ) : (
        <ul className="space-y-6">
          {libraryArticles.map((article) => (
            <li
              key={article.slug}
              className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0"
              data-reveal
            >
              <p className="text-sm text-mist/55">
                {locale === "fa" ? article.categoryFa : article.category}
              </p>
              <TransitionLink
                href={href(locale, `articles/${article.slug}`)}
                className={`${typo.subsectionTitle} text-mist transition hover:text-cyan`}
              >
                {libraryListTitle(article)}
              </TransitionLink>
              <p className="mt-3 text-mist/75">{article.excerpt}</p>
            </li>
          ))}
          {articles.map((article) => (
            <li
              key={article.slug}
              className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0"
              data-reveal
            >
              <p className="text-sm text-mist/55">{article.categoryFa}</p>
              <TransitionLink
                href={href(locale, `articles/${article.slug}`)}
                className={`mt-2 block ${typo.subsectionTitle} text-mist transition hover:text-cyan`}
              >
                {article.listTitle}
              </TransitionLink>
              <p className="mt-3 text-mist/75">{article.metaDescription}</p>
            </li>
          ))}
        </ul>
      )}
    </InnerMarkdownPage>
  );
}