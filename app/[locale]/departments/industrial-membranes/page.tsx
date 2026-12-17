import { notFound } from "next/navigation";
import { getDepartment } from "@/content/departments";
import { isLocale, type Locale } from "@/lib/i18n";

import { MembranesPreview } from "@/components/preview-pages/PreviewViews";
export default async function IndustrialMembranesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  if (!getDepartment("industrial-membranes")) notFound();

  return <MembranesPreview locale={locale} />;
}
