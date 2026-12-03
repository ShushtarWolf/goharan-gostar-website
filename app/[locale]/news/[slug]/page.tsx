import InnerMarkdownPage from "@/components/content/InnerMarkdownPage";
import { getNews, newsFor } from "@/content/editorial";
import { ui } from "@/content/ui";
import { asset } from "@/lib/asset";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return newsFor("fa").map((item) => ({
    locale: "fa",
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const item = getNews(slug, raw as Locale);
  if (!item) return {};
  return { title: `${item.title} | GXPORE` };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const item = getNews(slug, raw as Locale);
  if (!item) notFound();

  return (
    <InnerMarkdownPage title={item.title} eyebrow={ui.brand} subtitle={item.dateFa}>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(item.cover)} alt={item.coverAlt} className="w-full" />
      </figure>
      {item.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </InnerMarkdownPage>
  );
}
