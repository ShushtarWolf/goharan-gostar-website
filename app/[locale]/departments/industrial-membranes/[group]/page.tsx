import MembraneGroupView from "@/components/departments/MembraneGroupView";
import { getDepartmentGroup, membraneGroups } from "@/content/departments";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => membraneGroups().map((group) => ({ locale, group: group.id })));
}

export default async function MembraneGroupPage({
  params,
}: {
  params: Promise<{ locale: string; group: string }>;
}) {
  const { locale: raw, group } = await params;
  if (!isLocale(raw)) notFound();
  if (!getDepartmentGroup("industrial-membranes", group)) notFound();
  return <MembraneGroupView locale={raw as Locale} groupId={group} />;
}
