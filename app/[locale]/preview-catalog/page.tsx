import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DepartmentFrame from "@/components/departments/DepartmentFrame";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import { PRODUCT_CATALOG_SPECS } from "@/content/catalog-specs";
import { getDepartmentProduct } from "@/content/departments";
import { isLocale, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

export const dynamicParams = false;

export const metadata: Metadata = {
  title: "Preview: Materials Catalog Specs | GXPORE",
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

  return (
    <DepartmentFrame locale={locale}>
      <PageContent width="6xl" variant="soft">
        <div className="pt-12 md:pt-16">
        <p className={typo.eyebrowCyan}>PREVIEW · کاتالوگ مواد</p>
        <h1 className={`mt-3 ${typo.sectionTitle}`}>
          پیش‌نمایش نمودار نمایه انتخاب و جدول مشخصات (۶ محصول)
        </h1>
        <p className={`mt-4 max-w-2xl ${typo.bodyOnDarkSm}`}>
          صفحات زنده هنوز تغییر نکرده‌اند. روی هر محصول بزنید تا صفحه کامل محصول همراه با نمودار نمایه انتخاب و جدول مشخصات فنی را بررسی کنید.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATALOG_SPECS.map((item) => {
            const found = getDepartmentProduct(item.slug);
            const liveName = found ? t(found.product.name, locale) : item.catalogSubtitle;
            return (
              <TransitionLink
                key={item.slug}
                href={href(locale, `preview-catalog/${item.slug}`)}
                locale={locale}
                path={`preview-catalog/${item.slug}`}
                className="group flex flex-col justify-between border border-white/10 bg-white/[0.025] p-5 transition hover:border-cyan/45 hover:bg-white/[0.04]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-mist/50">
                    <span>{item.catalogTitle}</span>
                    <span className="shrink-0 tabular-nums text-cyan">
                      صفحه {item.catalogPage}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-semibold text-mist transition group-hover:text-cyan">
                    {liveName}
                  </h2>
                  <p className="mt-1 text-xs text-mist/60">
                    {item.metrics.length} شاخص در نمودار · {item.specs.length} ردیف در جدول مشخصات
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
      </PageContent>
    </DepartmentFrame>
  );
}
