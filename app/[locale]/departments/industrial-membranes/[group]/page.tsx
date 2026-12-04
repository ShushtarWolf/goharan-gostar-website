import DepartmentFrame from "@/components/departments/DepartmentFrame";
import DepartmentHero from "@/components/departments/DepartmentHero";
import GroupProductCards from "@/components/departments/GroupProductCards";
import PageContent from "@/components/layout/PageContent";
import TransitionLink from "@/components/motion/TransitionLink";
import {
  departmentProductPath,
  departmentsPage,
  getDepartmentGroup,
  membraneGroups,
} from "@/content/departments";
import { departmentProductPhoto } from "@/lib/departmentMedia";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    membraneGroups().map((group) => ({ locale, group: group.id })),
  );
}

export default async function MembraneGroupPage({
  params,
}: {
  params: Promise<{ locale: string; group: string }>;
}) {
  const { locale: raw, group: groupId } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const found = getDepartmentGroup("industrial-membranes", groupId);
  if (!found) notFound();

  const cards = found.group.products.map((product) => ({
    product,
    media: departmentProductPhoto(product),
    path: departmentProductPath(found.department.id, found.group.id, product.slug),
  }));

  return (
    <DepartmentFrame locale={locale}>
      <DepartmentHero
        locale={locale}
        eyebrow={t(found.department.title, locale)}
        title={t(found.group.title, locale)}
      />
      <PageContent width="6xl" variant="soft">
        <nav className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm text-cyan">
          <TransitionLink
            href={href(locale, "departments")}
            locale={locale}
            path="departments"
            className="transition hover:text-mist"
          >
            {t(departmentsPage.title, locale)}
          </TransitionLink>
          <TransitionLink
            href={href(locale, "departments/industrial-membranes")}
            locale={locale}
            path="departments/industrial-membranes"
            className="transition hover:text-mist"
          >
            {t(found.department.title, locale)}
          </TransitionLink>
        </nav>
        <GroupProductCards locale={locale} cards={cards} />
      </PageContent>
    </DepartmentFrame>
  );
}
