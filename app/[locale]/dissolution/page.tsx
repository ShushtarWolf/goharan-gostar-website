import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dissolution | انحلال | GXPORE",
  description:
    "A cinematic bilingual experience where typography dissolves — contact, hydration, perforation, dissolution, dispersion, diffusion.",
};

import { DissolutionPreview } from "@/components/preview-pages/PreviewViews";
export default async function DissolutionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <DissolutionPreview locale={locale} />;
}
