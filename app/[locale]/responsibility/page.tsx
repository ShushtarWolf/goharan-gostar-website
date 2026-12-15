import ResponsibilityView from "@/components/pages/ResponsibilityView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function ResponsibilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ResponsibilityView locale={raw as Locale} />;
}
