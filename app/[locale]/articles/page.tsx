import { notFound } from "next/navigation";
import { ui } from "@/content/ui";
import { isLocale, locales, type Locale } from "@/lib/i18n";

const EMPTY: { fa: string; en: string } = {
  fa: "هنوز مقاله‌ای منتشر نشده است.",
  en: "No articles have been published yet.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  return {
    title:
      locale === "fa"
        ? `مقالات علمی و آموزشی | ${ui.brand}`
        : `Articles | ${ui.brand}`,
    description:
      locale === "fa"
        ? "مقالات تخصصی گوهران گستر نادین درباره فیلم محلول در آب، PVA و فناوری‌های مرتبط."
        : "GXPORE technical articles.",
  };
}

import { ArticlesPreview } from "@/components/preview-pages/PreviewViews";
export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return <ArticlesPreview locale={locale} />;
}
