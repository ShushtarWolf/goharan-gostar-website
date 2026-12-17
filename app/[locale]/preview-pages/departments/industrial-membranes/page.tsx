import { MembranesPreview } from "@/components/preview-pages/PreviewViews";
import { previewMetadata } from "@/components/preview-pages/previewMeta";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const metadata = previewMetadata("Industrial membranes");

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <MembranesPreview locale={raw as Locale} />;
}
