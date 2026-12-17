import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

import { FaqPreview } from "@/components/preview-pages/PreviewViews";
export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <FaqPreview locale={locale} />;
}
