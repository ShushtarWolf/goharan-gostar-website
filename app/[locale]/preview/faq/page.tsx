import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaqPreview } from "@/components/preview-pages/PreviewViews";
import { faqPreviewItems } from "@/content/site-pages";
import { isLocale, type Locale } from "@/lib/i18n";

/**
 * Preview-only rewrite of the FAQ page for review before publishing.
 * noindex/nofollow, not in the sitemap, not linked from any live page.
 * Live /faq/ is unchanged until the rewrite is approved.
 */
export const metadata: Metadata = {
  title: "Preview: FAQ | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function FaqPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <FaqPreview locale={locale} items={faqPreviewItems} />;
}
