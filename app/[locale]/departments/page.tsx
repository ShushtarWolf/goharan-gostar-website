import DepartmentFrame from "@/components/departments/DepartmentFrame";
import DepartmentHero from "@/components/departments/DepartmentHero";
import { EmptyPhotoSlot } from "@/components/departments/DepartmentPhoto";
import PageContent from "@/components/layout/PageContent";
import TransitionLink from "@/components/motion/TransitionLink";
import { departments, departmentsPage } from "@/content/departments";
import { ui } from "@/content/ui";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import { notFound } from "next/navigation";

export default async function DepartmentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  return (
    <DepartmentFrame locale={locale}>
      <DepartmentHero
        locale={locale}
        eyebrow={ui.brand}
        title={t(departmentsPage.title, locale)}
        lede={t(departmentsPage.intro, locale)}
      />
      <PageContent width="6xl" variant="soft">
        <div className="grid gap-8 md:grid-cols-2">
          {departments.map((department) => (
            <TransitionLink
              key={department.id}
              href={href(locale, `departments/${department.id}`)}
              locale={locale}
              path={`departments/${department.id}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan/35 hover:bg-white/[0.06]"
            >
              <EmptyPhotoSlot className="aspect-[4/3] w-full" />
              <h2 className="px-3 pb-4 pt-6 text-center font-display text-2xl font-semibold leading-snug text-mist md:text-3xl">
                {t(department.title, locale)}
              </h2>
            </TransitionLink>
          ))}
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
