import CatalogProfileChart from "@/components/departments/CatalogProfileChart";
import CatalogSpecTable from "@/components/departments/CatalogSpecTable";
import Copy from "@/components/departments/Copy";
import DatasheetLink from "@/components/departments/DatasheetLink";
import DepartmentFrame from "@/components/departments/DepartmentFrame";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import ProductVideoHero from "@/components/products/ProductVideoHero";
import type { ProductCatalogSpec } from "@/content/catalog-specs";
import {
  departmentUi,
  departmentsPage,
  type DeptProduct,
} from "@/content/departments";
import { hasProductHero } from "@/content/product-hero-videos";
import { t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

/**
 * Preview-only clone of DepartmentProductView with the Materials Catalog
 * selection-profile bar chart (نمودار نمایه انتخاب) and technical spec table
 * (جدول مشخصات). Live product pages remain untouched until approved.
 */
export default function CatalogProductPreviewView({
  locale,
  product,
  catalogSpec,
  departmentTitle,
  departmentPath,
  backTitle,
  backPath,
}: {
  locale: Locale;
  product: DeptProduct;
  catalogSpec: ProductCatalogSpec;
  departmentTitle: string;
  departmentPath: string;
  backTitle: string;
  backPath: string;
}) {
  const hasVideo = hasProductHero(product.slug);
  const hero = hasVideo ? (
    <ProductVideoHero
      slug={product.slug}
      eyebrow={backTitle}
      title={t(product.name, locale)}
    />
  ) : null;

  const sections: { label: string; text: string }[] = [
    {
      label: t(departmentUi.application, locale),
      text: t(product.application, locale),
    },
    { label: t(departmentUi.types, locale), text: t(product.types, locale) },
    { label: t(departmentUi.sizes, locale), text: t(product.sizes, locale) },
  ];

  return (
    <DepartmentFrame locale={locale}>
      {hero}
      <PageContent width="6xl" variant="soft">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-cyan/25 bg-cyan/[0.06] px-4 py-2.5 text-xs text-mist/85">
          <span>
            پیش‌نمایش کاتالوگ مواد (صفحه {catalogSpec.catalogPage}) — صفحه زنده هنوز تغییر نکرده است.
          </span>
          <TransitionLink
            href={href(locale, "preview-catalog")}
            locale={locale}
            path="preview-catalog"
            className="font-medium text-cyan transition hover:text-mist"
          >
            فهرست ۶ پیش‌نمایش
          </TransitionLink>
        </div>

        <nav className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mist/55">
          <TransitionLink
            href={href(locale, "departments")}
            locale={locale}
            path="departments"
            className="transition hover:text-cyan"
          >
            {t(departmentsPage.title, locale)}
          </TransitionLink>
          {backPath !== departmentPath ? (
            <>
              <span aria-hidden>/</span>
              <TransitionLink
                href={href(locale, departmentPath)}
                locale={locale}
                path={departmentPath}
                className="transition hover:text-cyan"
              >
                {departmentTitle}
              </TransitionLink>
            </>
          ) : null}
          <span aria-hidden>/</span>
          <TransitionLink
            href={href(locale, backPath)}
            locale={locale}
            path={backPath}
            className={typo.linkCta}
          >
            {t(departmentUi.backTo, locale)} {backTitle}
          </TransitionLink>
        </nav>

        <div className="mt-10 md:mt-14">
          <div className="max-w-3xl">
            <Copy
              as="h1"
              locale={locale}
              text={t(product.name, locale)}
              className={typo.sectionTitle}
            />
            <Copy
              as="h2"
              locale={locale}
              text={t(departmentUi.intro, locale)}
              className={`${typo.subsectionTitle} ${typo.stackMd}`}
            />
            <Copy
              locale={locale}
              text={t(product.intro, locale)}
              className={`mt-4 ${typo.bodyOnDarkSm}`}
            />
          </div>
        </div>

        {sections.map((section) => (
          <section key={section.label} className="mt-12">
            <Copy
              as="h2"
              locale={locale}
              text={section.label}
              className={typo.subsectionTitle}
            />
            <Copy
              locale={locale}
              text={section.text}
              className={`mt-4 ${typo.bodyOnDarkSm}`}
            />
          </section>
        ))}

        <section className="mt-14">
          <Copy
            as="h2"
            locale={locale}
            text="نمودار نمایه انتخاب"
            className={typo.subsectionTitle}
          />
          <CatalogProfileChart metrics={catalogSpec.metrics} locale={locale} />
        </section>

        <section className="mt-14">
          <Copy
            as="h2"
            locale={locale}
            text="جدول مشخصات"
            className={typo.subsectionTitle}
          />
          <CatalogSpecTable rows={catalogSpec.specs} locale={locale} />
        </section>

        <div className="mt-10">
          <DatasheetLink locale={locale} url={product.datasheetUrl} />
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
