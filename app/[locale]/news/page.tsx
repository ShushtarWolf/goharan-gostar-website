import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

const NEWS_EMPTY = {
  fa: "هنوز خبری منتشر نشده است.",
  en: "No news has been published yet.",
};

import { NewsPreview } from "@/components/preview-pages/PreviewViews";
export default async function NewsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <NewsPreview locale={locale} />;
}
