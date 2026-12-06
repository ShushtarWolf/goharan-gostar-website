import DepartmentFrame from "@/components/departments/DepartmentFrame";
import DepartmentsPortal from "@/components/departments/DepartmentsPortal";
import Copy from "@/components/departments/Copy";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import {
  departments,
  departmentsPage,
  getDepartment,
} from "@/content/departments";
import { ui } from "@/content/ui";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function DepartmentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const biodegradable = getDepartment("biodegradable");
  const membranes = getDepartment("industrial-membranes");
  if (!biodegradable || !membranes) notFound();

  return (
    <DepartmentFrame locale={locale}>
      <DepartmentsPortal
        locale={locale}
        brand={ui.brand}
        pageTitle={t(departmentsPage.title, locale)}
        biodegradable={{
          id: "biodegradable",
          title: t(biodegradable.title, locale),
          chips: biodegradable.groups.map((group) => t(group.title, locale)),
        }}
        membranes={{
          id: "industrial-membranes",
          title: t(membranes.title, locale),
          chips: membranes.groups.slice(0, 4).map((group) => t(group.title, locale)),
        }}
      />
      <PageContent width="3xl" variant="soft">
        <Copy
          as="p"
          locale={locale}
          text={t(departmentsPage.intro, locale)}
          className={`${typo.bodyOnDark} text-center`}
        />
        {/* Keep department destinations reachable for crawlers / no-JS */}
        <ul className="sr-only">
          {departments.map((department) => (
            <li key={department.id}>{t(department.title, locale)}</li>
          ))}
        </ul>
      </PageContent>
    </DepartmentFrame>
  );
}
