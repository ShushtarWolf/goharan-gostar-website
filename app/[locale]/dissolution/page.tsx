import DissolutionExperience from "@/components/dissolution/DissolutionExperience";
import { isLocale, type Locale } from "@/lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Dissolution | انحلال | GXPORE",
  description:
    "A cinematic bilingual experience where typography dissolves — contact, hydration, perforation, dissolution, dispersion, diffusion.",
};

export default async function DissolutionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <DissolutionExperience locale={locale} />;
}
