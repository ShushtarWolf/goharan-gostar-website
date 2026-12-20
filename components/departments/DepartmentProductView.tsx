import CatalogProfileChart from "@/components/departments/CatalogProfileChart";
import CatalogSpecTable from "@/components/departments/CatalogSpecTable";
import Copy from "@/components/departments/Copy";
import DatasheetLink from "@/components/departments/DatasheetLink";
import DepartmentFrame from "@/components/departments/DepartmentFrame";
import DepartmentPhoto from "@/components/departments/DepartmentPhoto";
import DepartmentSpecsTable from "@/components/departments/DepartmentSpecsTable";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import {
  departmentUi,
  departmentsPage,
  type DeptProduct,
} from "@/content/departments";
import { getProductCatalogSpec } from "@/content/catalog-specs";
import type { ProductMedia } from "@/content/products.types";
import { t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import ProductVideoHero from "@/components/products/ProductVideoHero";
import { hasProductHero } from "@/content/product-hero-videos";

export default function DepartmentProductView({
  locale,
  product,
  media,
  departmentTitle,
  departmentPath,
  backTitle,
  backPath,
}: {
  locale: Locale;
  product: DeptProduct;
  media: ProductMedia | null;
  departmentTitle: string;
  departmentPath: string;
  backTitle: string;
  backPath: string;
}) {
  /** Products with a hero video get a full-screen scroll video and no product photo. */
  const hasVideo = hasProductHero(product.slug);
  const hidePhoto = hasVideo;
  const hero = hasVideo ? (
    <ProductVideoHero
      slug={product.slug}
      eyebrow={backTitle}
      title={t(product.name, locale)}
    />
  ) : null;
  const heroMedia = media
    ? { ...media, sizes: "(max-width: 768px) 92vw, 560px" }
    : null;
  const specs = [
    [t(departmentUi.specColumn, locale)],
    ...t(product.specs, locale).map((item) => [item]),
  ];
  /**
   * Materials Catalog (کاتالوگ مواد) selection-profile chart and spec table,
   * Persian data only, so fa pages of products with catalog data show them in
   * place of the old parameter-name-only specs stub. Other pages are unchanged.
   */
  const catalogSpec = locale === "fa" ? getProductCatalogSpec(product.slug) : undefined;
  const sections: { label: string; text: string }[] = [
    { label: t(departmentUi.application, locale), text: t(product.application, locale) },
    { label: t(departmentUi.types, locale), text: t(product.types, locale) },
    { label: t(departmentUi.sizes, locale), text: t(product.sizes, locale) },
  ];

  return (
    <DepartmentFrame locale={locale}>
      {hero}
      <PageContent width="6xl" variant="soft">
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

        <div
          className={
            hidePhoto
              ? "mt-10 md:mt-14"
              : "mt-10 grid items-start gap-10 md:mt-14 md:grid-cols-2 md:gap-14"
          }
        >
          {hidePhoto ? null : (
          <DepartmentPhoto
            media={heroMedia}
            slug={product.slug}
            locale={locale}
            label={t(product.name, locale)}
            frameClassName="aspect-[4/3] w-full"
            imgClassName="max-h-[28rem] w-full p-2"
            eager
          />
          )}
          <div className={hidePhoto ? "max-w-3xl" : undefined}>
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

        {catalogSpec ? (
          <>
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
          </>
        ) : (
        <section className="mt-12">
          <Copy
            as="h2"
            locale={locale}
            text={t(departmentUi.specs, locale)}
            className={typo.subsectionTitle}
          />
          <DepartmentSpecsTable rows={specs} locale={locale} />
        </section>
        )}

        <div className="mt-10">
          <DatasheetLink locale={locale} url={product.datasheetUrl} />
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
