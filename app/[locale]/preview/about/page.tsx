import type { Metadata } from "next";
import AboutView from "@/components/pages/AboutView";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/** Review copy of the redesigned About page. Not linked, not indexed. The live page is untouched. */
export const metadata: Metadata = {
  title: "Preview: About | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function AboutPreview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <AboutView locale={raw as Locale} />;
}
