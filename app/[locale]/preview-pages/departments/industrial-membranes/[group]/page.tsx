import { MembraneGroupPreview } from "@/components/preview-pages/PreviewViews";
import { previewMetadata } from "@/components/preview-pages/previewMeta";
import { getDepartmentGroup, membraneGroups } from "@/content/departments";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export const metadata = previewMetadata("Industrial membranes group");

export function generateStaticParams() {
  return locales.flatMap((locale) => membraneGroups().map((group) => ({ locale, group: group.id })));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; group: string }>;
}) {
  const { locale: raw, group } = await params;
  if (!isLocale(raw)) notFound();
  if (!getDepartmentGroup("industrial-membranes", group)) notFound();
  return <MembraneGroupPreview locale={raw as Locale} groupId={group} />;
}
