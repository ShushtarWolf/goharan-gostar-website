import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BidiText from "@/components/departments/BidiText";
import DepartmentFrame from "@/components/departments/DepartmentFrame";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import {
  PREVIEW_CATALOG_ENTRIES,
  getPreviewCatalogEntry,
} from "@/content/catalog-specs";
import { departments } from "@/content/departments";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

export const dynamicParams = false;

export const metadata: Metadata = {
  title: "Preview: Materials Catalog (All 32 Products) | GXPORE",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export function generateStaticParams() {
  return [{ locale: "fa" }];
}

export default async function CatalogPreviewIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (raw !== "fa" || !isLocale(raw)) notFound();
  const locale = raw as Locale;

  const verbatimCount = PREVIEW_CATALOG_ENTRIES.filter(
    (item) => item.source === "verbatim",
  ).length;
  const authoredCount = PREVIEW_CATALOG_ENTRIES.length - verbatimCount;

  return (
    <DepartmentFrame locale={locale}>
      <PageContent width="6xl" variant="soft">
        <div className="pt-12 md:pt-16">
          <p className={typo.eyebrowCyan}>PREVIEW · کاتالوگ مواد</p>
          <h1 className={`mt-3 ${typo.sectionTitle}`}>
            پیش‌نمایش کاتالوگ کامل محصولات ({PREVIEW_CATALOG_ENTRIES.length} محصول)
          </h1>
          <p className={`mt-4 max-w-3xl ${typo.bodyOnDarkSm}`}>
            صفحات زنده هنوز تغییر نکرده‌اند. همه ۳۲ محصول سایت با ساختار یکپارچه (دو پاراگراف توضیح، ویژگی‌های کاربردی، نمودار نمایه انتخاب، کاربرد و جدول مشخصات) برای بررسی در اینجا قرار گرفته‌اند.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="border border-cyan/40 bg-cyan/15 px-3 py-1.5 font-medium text-cyan">
              متن دقیق اسکرین‌شات: {verbatimCount} محصول
            </span>
            <span className="border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 font-medium text-amber-200">
              نگارش‌شده هم‌سبک: {authoredCount} محصول
            </span>
          </div>

          <div className="mt-12 space-y-14">
            {departments.map((dept) => (
              <section key={dept.id} className="space-y-8">
                <div className="border-b border-white/10 pb-3">
                  <p className="text-xs font-medium tracking-wider text-cyan/80">
                    {dept.id === "biodegradable" ? "بخش اول" : "بخش دوم"}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-mist sm:text-2xl">
                    {t(dept.title, locale)}
                  </h2>
                </div>

                {dept.groups.map((group) => (
                  <div key={group.id} className="space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-medium text-mist/90 sm:text-lg">
                        <BidiText text={t(group.title, locale)} />
                      </h3>
                      <span className="text-xs text-mist/45">
                        {group.products.length} محصول
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {group.products.map((product) => {
                        const entry = getPreviewCatalogEntry(product.slug);
                        if (!entry) return null;
                        const isVerbatim = entry.source === "verbatim";
                        return (
                          <TransitionLink
                            key={entry.slug}
                            href={href(locale, `preview-catalog/${entry.slug}`)}
                            locale={locale}
                            path={`preview-catalog/${entry.slug}`}
                            className="group flex min-w-0 flex-col justify-between border border-white/10 bg-white/[0.025] p-5 transition hover:border-cyan/45 hover:bg-white/[0.04]"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span
                                  className={
                                    isVerbatim
                                      ? "border border-cyan/35 bg-cyan/10 px-2 py-0.5 text-[11px] font-medium text-cyan"
                                      : "border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-200"
                                  }
                                >
                                  {isVerbatim ? "اسکرین‌شات" : "نگارش‌شده"}
                                </span>
                                <span className="shrink-0 tabular-nums text-mist/50">
                                  صفحه {entry.catalogPage}
                                </span>
                              </div>

                              <h4 className="mt-3 font-display text-base font-semibold text-mist transition group-hover:text-cyan sm:text-lg">
                                <BidiText text={entry.faName} />
                              </h4>
                              <p
                                dir="ltr"
                                className="mt-1 truncate font-mono text-[11px] text-mist/50"
                              >
                                {entry.enName}
                              </p>
                              <p className="mt-3 text-xs text-mist/60">
                                {entry.metrics.length} شاخص در نمودار ·{" "}
                                {entry.specs.length} ردیف در جدول مشخصات
                              </p>
                            </div>

                            <span className="mt-5 text-xs font-medium text-cyan">
                              مشاهده پیش‌نمایش ←
                            </span>
                          </TransitionLink>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
