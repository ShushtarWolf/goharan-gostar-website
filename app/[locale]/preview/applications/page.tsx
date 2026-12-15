import type { Metadata } from "next";
import ApplicationsPageView from "@/components/pages/ApplicationsPageView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/** Review copy of the redesigned Applications page. Not linked, not indexed. The live page is untouched. */
export const metadata: Metadata = {
  title: "Preview: Applications | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function ApplicationsPreview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ApplicationsPageView locale={raw as Locale} />;
}
