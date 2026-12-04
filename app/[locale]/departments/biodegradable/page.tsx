import DepartmentFrame from "@/components/departments/DepartmentFrame";
import DepartmentHero from "@/components/departments/DepartmentHero";
import FamilySelector, {
  type FamilyChoice,
} from "@/components/departments/FamilySelector";
import PageContent from "@/components/layout/PageContent";
import TransitionLink from "@/components/motion/TransitionLink";
import {
  departmentProductPath,
  departmentsPage,
  getDepartment,
} from "@/content/departments";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { notFound } from "next/navigation";

export default async function BiodegradableDepartmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const department = getDepartment("biodegradable");
  if (!department) notFound();

  const families: FamilyChoice[] = department.groups.map((group) => ({
    id: group.id,
    title: t(group.title, locale),
    intro: group.intro ? t(group.intro, locale) : "",
    products: group.products.map((product) => {
      const path = departmentProductPath(department.id, group.id, product.slug);
      return {
        slug: product.slug,
        name: t(product.name, locale),
        href: href(locale, path),
        path,
      };
    }),
  }));

  return (
    <DepartmentFrame locale={locale}>
      <DepartmentHero
        locale={locale}
        eyebrow={t(departmentsPage.title, locale)}
        title={t(department.title, locale)}
        lede={t(department.hero, locale)}
      />
      <PageContent width="6xl" variant="soft">
        <TransitionLink
          href={href(locale, "departments")}
          locale={locale}
          path="departments"
          className="mb-10 inline-block text-sm text-cyan transition hover:text-mist"
        >
          {t(departmentsPage.title, locale)}
        </TransitionLink>
        <FamilySelector
          locale={locale}
          families={families}
          label={t(department.title, locale)}
        />
      </PageContent>
    </DepartmentFrame>
  );
}
