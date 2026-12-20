import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogProductPreviewView from "@/components/preview-pages/CatalogProductPreviewView";
import {
  catalogPreviewSlugs,
  getProductCatalogSpec,
} from "@/content/catalog-specs";
import { getDepartmentProduct } from "@/content/departments";
import { isLocale, t, type Locale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalogPreviewSlugs().map((slug) => ({ locale: "fa", slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const spec = getProductCatalogSpec(slug);
  const found = getDepartmentProduct(slug);
  const label =
    found && isLocale(raw)
      ? t(found.product.name, raw as Locale)
      : spec?.catalogSubtitle ?? "Catalog Preview";
  return {
    title: `Preview: ${label} | GXPORE`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
  };
}

export default async function CatalogProductPreviewPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (raw !== "fa" || !isLocale(raw)) notFound();
  const locale = raw as Locale;
  const found = getDepartmentProduct(slug);
  const catalogSpec = getProductCatalogSpec(slug);
  if (!found || !catalogSpec) notFound();

  const isBio = found.department.id === "biodegradable";
  const departmentPath = isBio
    ? "departments/biodegradable"
    : "departments/industrial-membranes";
  const backTitle = isBio
    ? t(found.department.title, locale)
    : t(found.group.title, locale);
  const backPath = isBio
    ? departmentPath
    : `departments/industrial-membranes/${found.group.id}`;

  return (
    <CatalogProductPreviewView
      locale={locale}
      product={found.product}
      catalogSpec={catalogSpec}
      departmentTitle={t(found.department.title, locale)}
      departmentPath={departmentPath}
      backTitle={backTitle}
      backPath={backPath}
    />
  );
}
