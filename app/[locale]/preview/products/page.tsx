import type { Metadata } from "next";
import PageContent from "@/components/layout/PageContent";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import FrameHero from "@/components/pages/FrameHero";
import ProductsCatalog from "@/components/products/ProductsCatalog";
import { ui } from "@/content/ui";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/**
 * Preview-only: the /products/ overview page with a full-screen scroll-scrub video hero
 * (page-products / page-products-m frames), same FrameHero + CompanyPageShell as the department pages.
 * noindex/nofollow, not in the sitemap, not linked from any live page.
 * Live /products/ is unchanged until this is approved.
 */
export const metadata: Metadata = {
  title: "Preview: Products | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function ProductsVideoPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <CompanyPageShell>
      <FrameHero
        id="products-hero"
        folder="page-products"
        mobileFolder="page-products-m"
        eyebrow={ui.brand}
        title={t(ui.productsPage.title, locale)}
      />
      <PageContent width="6xl" variant="soft">
        <ProductsCatalog locale={locale} />
      </PageContent>
    </CompanyPageShell>
  );
}
