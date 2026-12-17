import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

import { SinteredPreview } from "@/components/preview-pages/PreviewViews";
export default async function PorousPlasticPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <SinteredPreview locale={locale} />;
}
