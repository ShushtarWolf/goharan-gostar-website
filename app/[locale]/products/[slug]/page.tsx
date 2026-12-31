import type { Metadata } from "next";
import { products, getProduct } from "@/content/products";
import { legacyProductRedirect } from "@/lib/mainProducts";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { notFound } from "next/navigation";

/**
 * Old /products/<slug>/ catalog pages are no longer product pages. The site shows
 * only the 32 main products: their old URLs redirect to the video product page,
 * and catalog-only products redirect to the matching product group page.
 * The old URL stays built so existing links keep working.
 */
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !getProduct(slug)) return {};
  return {
    title: "Redirect | GXPORE",
    robots: { index: false, follow: true },
    alternates: { canonical: href(raw as Locale, legacyProductRedirect(slug)) },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  if (!getProduct(slug)) notFound();

  const target = href(locale, legacyProductRedirect(slug));
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p className="px-6 py-32 text-center text-mist">
        <a href={target} className="text-cyan underline">
          {locale === "fa" ? "مشاهدهٔ محصول" : "View the product"}
        </a>
      </p>
    </>
  );
}
