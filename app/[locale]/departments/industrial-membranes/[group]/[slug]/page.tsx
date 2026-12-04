import DepartmentProductView from "@/components/departments/DepartmentProductView";
import {
  getDepartmentProduct,
  membraneProductParams,
} from "@/content/departments";
import { departmentProductPhoto } from "@/lib/departmentMedia";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    membraneProductParams().map(({ group, slug }) => ({ locale, group, slug })),
  );
}

export default async function MembraneProductPage({
  params,
}: {
  params: Promise<{ locale: string; group: string; slug: string }>;
}) {
  const { locale: raw, group, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const found = getDepartmentProduct(slug);
  if (
    !found ||
    found.department.id !== "industrial-membranes" ||
    found.group.id !== group
  ) {
    notFound();
  }

  return (
    <DepartmentProductView
      locale={locale}
      product={found.product}
      media={departmentProductPhoto(found.product)}
      departmentTitle={t(found.department.title, locale)}
      departmentPath="departments/industrial-membranes"
      backTitle={t(found.group.title, locale)}
      backPath={`departments/industrial-membranes/${found.group.id}`}
    />
  );
}
