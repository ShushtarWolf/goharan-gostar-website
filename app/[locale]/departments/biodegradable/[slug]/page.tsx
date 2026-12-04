import DepartmentProductView from "@/components/departments/DepartmentProductView";
import { biodegradableSlugs, getDepartmentProduct } from "@/content/departments";
import { departmentProductPhoto } from "@/lib/departmentMedia";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    biodegradableSlugs().map((slug) => ({ locale, slug })),
  );
}

export default async function BiodegradableProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const found = getDepartmentProduct(slug);
  if (!found || found.department.id !== "biodegradable") notFound();

  const backPath = "departments/biodegradable";
  return (
    <DepartmentProductView
      locale={locale}
      product={found.product}
      media={departmentProductPhoto(found.product)}
      departmentTitle={t(found.department.title, locale)}
      departmentPath={backPath}
      backTitle={t(found.department.title, locale)}
      backPath={backPath}
    />
  );
}
