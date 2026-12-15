import ApplicationsPageView from "@/components/pages/ApplicationsPageView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function ApplicationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ApplicationsPageView locale={raw as Locale} />;
}
