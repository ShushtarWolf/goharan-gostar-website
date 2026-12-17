import { notFound } from "next/navigation";
import {
  getDepartment,
} from "@/content/departments";
import { isLocale, type Locale } from "@/lib/i18n";

import { BiodegradablePreview } from "@/components/preview-pages/PreviewViews";
export default async function BiodegradableDepartmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  if (!getDepartment("biodegradable")) notFound();

  return <BiodegradablePreview locale={locale} />;
}
