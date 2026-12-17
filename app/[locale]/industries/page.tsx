import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

import { IndustriesPreview } from "@/components/preview-pages/PreviewViews";
export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <IndustriesPreview locale={locale} />;
}
