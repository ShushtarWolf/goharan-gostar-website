import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleTemplate from "@/components/content/ArticleTemplate";
import {
  getPreviewArticle,
  previewArticlesFor,
} from "@/content/preview-articles";
import { isLocale, locales, type Locale } from "@/lib/i18n";

/**
 * Preview-only article pages for review before publishing.
 * noindex/nofollow, not in the sitemap, not linked from any live page.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  const params = locales.flatMap((locale) =>
    previewArticlesFor(locale).map((article) => ({
      locale,
      slug: article.slug,
    })),
  );
  // Static export needs at least one param; this path simply renders 404.
  return params.length ? params : [{ locale: "fa", slug: "none" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const article = isLocale(raw)
    ? getPreviewArticle(slug, raw as Locale)
    : undefined;
  return {
    title: article ? `Preview: ${article.title} | GXPORE` : "Preview | GXPORE",
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
  };
}

export default async function ArticlePreviewPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const article = getPreviewArticle(slug, locale);
  if (!article) notFound();
  return <ArticleTemplate article={article} locale={locale} preview />;
}
