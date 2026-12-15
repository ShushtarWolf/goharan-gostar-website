import type { Metadata } from "next";
import DepartmentProductView from "@/components/departments/DepartmentProductView";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import FrameHero from "@/components/pages/FrameHero";
import { getDepartmentProduct } from "@/content/departments";
import { productHeroFolder, productHeroVideos } from "@/content/product-hero-videos";
import { departmentProductPhoto } from "@/lib/departmentMedia";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/**
 * Review copies of product pages with a full-screen scroll video hero.
 * Not linked, not indexed. The live product pages are untouched.
 */
export const metadata: Metadata = {
  title: "Preview: Product | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    productHeroVideos.map((slug) => ({ locale, slug })),
  );
}

export default async function ProductPreviewPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const found = getDepartmentProduct(slug);
  if (!found || !productHeroVideos.includes(slug)) notFound();

  const membranes = found.department.id === "industrial-membranes";
  const departmentPath = membranes
    ? "departments/industrial-membranes"
    : "departments/biodegradable";
  const backPath =
    membranes && found.group
      ? `departments/industrial-membranes/${found.group.id}`
      : departmentPath;
  const backTitle =
    membranes && found.group
      ? t(found.group.title, locale)
      : t(found.department.title, locale);
  const folder = productHeroFolder(slug);

  return (
    <DepartmentProductView
      locale={locale}
      product={found.product}
      media={departmentProductPhoto(found.product)}
      departmentTitle={t(found.department.title, locale)}
      departmentPath={departmentPath}
      backTitle={backTitle}
      backPath={backPath}
      hidePhoto
      hero={
        <CompanyPageShell>
          <FrameHero
            id={`product-hero-${slug}`}
            folder={folder}
            mobileFolder={`${folder}-m`}
            eyebrow={backTitle}
            title={t(found.product.name, locale)}
          />
        </CompanyPageShell>
      }
    />
  );
}
