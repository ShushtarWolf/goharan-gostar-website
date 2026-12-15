import type { Metadata } from "next";
import CareerView from "@/components/pages/CareerView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/** Review copy of the redesigned Careers page. Not linked, not indexed. The live page is untouched. */
export const metadata: Metadata = {
  title: "Preview: Careers | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function CareerPreview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <CareerView locale={raw as Locale} />;
}
