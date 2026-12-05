import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/** Test route: the full home page with the cinematic "Our solutions" chapters. Not linked, not indexed. */
export const metadata: Metadata = {
  title: "Preview: Our solutions | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function SolutionsPreview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <HomeExperience locale={raw as Locale} solutionsPreview />;
}
