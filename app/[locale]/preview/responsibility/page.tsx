import type { Metadata } from "next";
import ResponsibilityView from "@/components/pages/ResponsibilityView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/** Review copy of the redesigned Responsibility page. Not linked, not indexed. The live page is untouched. */
export const metadata: Metadata = {
  title: "Preview: Responsibility | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function ResponsibilityPreview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ResponsibilityView locale={raw as Locale} />;
}
