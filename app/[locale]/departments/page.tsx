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

  const portalLine =
    locale === "fa"
      ? "یک کپسول مفهومی — لایه PVA محلول در یک سو، فیلتر متخلخل در سوی دیگر."
      : "One conceptual capsule — soluble PVA wrap on one side, porous filter on the other.";

  const biodegradableBlurb =
    locale === "fa"
      ? "کامپاند و فیلم‌های محلول بر پایه PVA"
      : "PVA-based compounds and soluble films";
  const membranesBlurb =
    locale === "fa"
      ? "فیلترها و قطعات متخلخل بر اساس کاربرد"
      : "Filters and porous parts by application";

  return (
    <DepartmentFrame locale={locale}>
      <DepartmentsPortal
        locale={locale}
        brand={ui.brand}
        pageTitle={t(departmentsPage.title, locale)}
        line={portalLine}
        biodegradable={{
          id: "biodegradable",
          title: t(biodegradable.title, locale),
          blurb: biodegradableBlurb,
        }}
        membranes={{
          id: "industrial-membranes",
          title: t(membranes.title, locale),
          blurb: membranesBlurb,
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
