import DepartmentFrame from "@/components/departments/DepartmentFrame";
import DepartmentHero from "@/components/departments/DepartmentHero";
import PageContent from "@/components/layout/PageContent";
import TransitionLink from "@/components/motion/TransitionLink";
import { departmentsPage, getDepartment } from "@/content/departments";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { notFound } from "next/navigation";

export default async function IndustrialMembranesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const department = getDepartment("industrial-membranes");
  if (!department) notFound();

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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {department.groups.map((group) => (
            <TransitionLink
              key={group.id}
              href={href(locale, `departments/industrial-membranes/${group.id}`)}
              locale={locale}
              path={`departments/industrial-membranes/${group.id}`}
              className="flex min-h-36 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-8 text-center transition hover:border-cyan/45 hover:bg-cyan/10"
            >
              <h2 className="font-display text-xl font-semibold leading-snug text-mist md:text-2xl">
                {t(group.title, locale)}
              </h2>
            </TransitionLink>
          ))}
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
