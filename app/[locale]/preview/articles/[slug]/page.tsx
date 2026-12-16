import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleTemplate from "@/components/content/ArticleTemplate";
import {
  getPreviewArticle,
  previewArticlesFor,
} from "@/content/preview-articles";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

/**
 * Preview-only article pages for review before publishing.
 * noindex/nofollow, not in the sitemap, not linked from any live page.
 * Published articles' old preview paths redirect to their live /articles/ page.
 */
export const dynamicParams = false;

/** Old preview paths of articles that are now published: [locale, slug] -> live path. */
const PUBLISHED_PREVIEW_REDIRECTS: { locale: Locale; slug: string; to: string }[] = [
  {
    locale: "fa",
    slug: "what-is-pva-solution-casting",
    to: "articles/what-is-pva-solution-casting",
  },
  {
    locale: "fa",
    slug: "polymeric-porous-filter-manufacturing",
    to: "articles/polymeric-porous-filter-manufacturing",
  },
];

function redirectFor(locale: string, slug: string) {
  return PUBLISHED_PREVIEW_REDIRECTS.find(
    (r) => r.locale === locale && r.slug === slug,
  );
}

export function generateStaticParams() {
  const params = locales.flatMap((locale) =>
    previewArticlesFor(locale).map((article) => ({
      locale,
      slug: article.slug,
    })),
  );
  for (const r of PUBLISHED_PREVIEW_REDIRECTS) {
    params.push({ locale: r.locale, slug: r.slug });
  }
  // Static export needs at least one param; this path simply renders 404.
  return params.length ? params : [{ locale: "fa", slug: "none" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const redirect = redirectFor(raw, slug);
  if (redirect) {
    return {
      title: "Redirect | GXPORE",
      robots: { index: false, follow: true },
      alternates: { canonical: href(redirect.locale, redirect.to) },
    };
  }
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

  const redirect = redirectFor(locale, slug);
  if (redirect) {
    const target = href(redirect.locale, redirect.to);
    return (
      <>
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
        <p className="px-6 py-32 text-center text-mist">
          <a href={target} className="text-cyan underline">
            {locale === "fa" ? "مشاهدهٔ مقاله" : "View the article"}
          </a>
        </p>
      </>
    );
  }

  const article = getPreviewArticle(slug, locale);
  if (!article) notFound();
  return <ArticleTemplate article={article} locale={locale} preview />;
}
