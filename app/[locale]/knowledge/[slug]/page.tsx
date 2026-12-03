import ArticleBlocks from "@/components/content/ArticleBlocks";
import InnerMarkdownPage from "@/components/content/InnerMarkdownPage";
import { articlesFor, getArticle } from "@/content/editorial";
import { ui } from "@/content/ui";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return articlesFor("fa").map((article) => ({
    locale: "fa",
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const article = getArticle(slug, raw as Locale);
  if (!article) return {};
  return { title: `${article.listTitle} | GXPORE` };
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const article = getArticle(slug, raw as Locale);
  if (!article) notFound();

  return (
    <InnerMarkdownPage title={article.title} eyebrow={ui.brand}>
      <ArticleBlocks blocks={article.blocks} />
    </InnerMarkdownPage>
  );
}
