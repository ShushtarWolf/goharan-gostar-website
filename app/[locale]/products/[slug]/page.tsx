import type { Metadata } from "next";
import ProductDetailView from "@/components/products/ProductDetailView";
import { products, getProduct } from "@/content/products";
import { getDepartmentProduct } from "@/content/departments";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { catalogProductPath } from "@/lib/productLinks";
import { notFound } from "next/navigation";

/**
 * Old catalog pages of products that also have a department product page (the
 * video version) redirect there, so each of those products has only one page.
 * The old URL stays built so existing links keep working.
 */
function redirectTarget(slug: string): string | undefined {
  return getDepartmentProduct(slug) ? catalogProductPath(slug) : undefined;
}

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
  const to = isLocale(raw) ? redirectTarget(slug) : undefined;
  if (!to || !isLocale(raw)) return {};
  return {
    title: "Redirect | GXPORE",
    robots: { index: false, follow: true },
    alternates: { canonical: href(raw as Locale, to) },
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
  const product = getProduct(slug);
  if (!product) notFound();

  const to = redirectTarget(slug);
  if (to) {
    const target = href(locale, to);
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

  return <ProductDetailView product={product} locale={locale} />;
}
