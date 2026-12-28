import ArticleBlocks from "@/components/content/ArticleBlocks";
import ArticleTemplate from "@/components/content/ArticleTemplate";
import InnerMarkdownPage from "@/components/content/InnerMarkdownPage";
import ArticleJsonLd, {
  absoluteArticleUrl,
} from "@/components/seo/ArticleJsonLd";
import TransitionLink from "@/components/motion/TransitionLink";
import { articlesFor, getSiteArticle } from "@/content/articles";
import {
  getPublishedLibraryArticle,
  publishedLibraryArticlesFor,
} from "@/content/published-articles";
import { ui } from "@/content/ui";
import { asset } from "@/lib/asset";
import { isLocale, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { siteUrl } from "@/lib/site-url";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...articlesFor("fa").map((article) => ({
      locale: "fa",
      slug: article.slug,
    })),
    ...publishedLibraryArticlesFor("fa").map((article) => ({
      locale: "fa",
      slug: article.slug,
    })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const library = getPublishedLibraryArticle(slug, raw as Locale);
  if (library) {
    const ogLib = asset(library.cover);
    return {
      metadataBase: new URL(siteUrl()),
      title: `${library.title} | GXPORE`,
      description: library.excerpt,
      // Published article: indexable on goharangostar.com; GitHub Pages stays noindex.
      robots:
        process.env.GITHUB_PAGES === "true"
          ? { index: false, follow: false }
          : { index: true, follow: true },
      openGraph: {
        title: library.title,
        description: library.excerpt,
        type: "article",
        locale: "fa_IR",
        publishedTime: library.date,
        images: [{ url: ogLib, width: 1200, alt: library.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: library.title,
        description: library.excerpt,
        images: [ogLib],
      },
      alternates: {
        canonical: absoluteArticleUrl(siteUrl(), raw, slug),
      },
    };
  }
  const article = getSiteArticle(slug, raw as Locale);
  if (!article) return {};

  const og = asset(article.ogImage);
  return {
    metadataBase: new URL(siteUrl()),
    title: `${article.seoTitle} | GXPORE`,
    description: article.metaDescription,
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      type: "article",
      locale: "fa_IR",
      publishedTime: article.publishedIso,
      images: [{ url: og, width: 1200, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [og],
    },
    alternates: {
      canonical: absoluteArticleUrl(siteUrl(), raw, slug),
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const library = getPublishedLibraryArticle(slug, locale);
  if (library) {
    return <ArticleTemplate article={library} locale={locale} />;
  }
  const article = getSiteArticle(slug, locale);
  if (!article) notFound();

  const canonical = absoluteArticleUrl(siteUrl(), locale, slug);

  return (
    <>
      <ArticleJsonLd
        headline={article.title}
        description={article.metaDescription}
        datePublished={article.publishedIso}
        url={canonical}
        image={`${siteUrl()}${asset(article.ogImage)}`}
        inLanguage="fa"
      />
      <InnerMarkdownPage
        title={article.title}
        eyebrow={article.categoryFa}
        subtitle={article.publishedIso}
        width="3xl"
      >
        <TransitionLink
          href={href(locale, "articles")}
          className="text-sm text-cyan transition hover:text-mist"
        >
          {locale === "fa" ? "← بازگشت به مقالات" : "← Back to articles"}
        </TransitionLink>
        <ArticleBlocks blocks={article.blocks} responsiveImages />
      </InnerMarkdownPage>
    </>
  );
}