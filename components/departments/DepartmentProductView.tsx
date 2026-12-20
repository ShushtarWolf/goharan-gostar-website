import BidiText from "@/components/departments/BidiText";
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
import ProductVideoHero from "@/components/products/ProductVideoHero";
import { getCatalogProductEntry } from "@/content/catalog-specs";
import {
  departmentUi,
  departmentsPage,
  type DeptProduct,
} from "@/content/departments";
import { hasProductHero } from "@/content/product-hero-videos";
import type { ProductMedia } from "@/content/products.types";
import { t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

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
  /**
   * Materials Catalog (کاتالوگ مواد) full Persian product dataset:
   * all 32 Persian product pages render the unified catalog layout (enName,
   * 2 description paragraphs, practical features, 5-bar selection-profile chart,
   * applications, and 6-row technical spec table). Other locales are untouched.
   */
  const catalogEntry = locale === "fa" ? getCatalogProductEntry(product.slug) : undefined;

  /** Products with a hero video get a full-screen scroll video and no product photo. */
  const hasVideo = hasProductHero(product.slug);
  const hidePhoto = hasVideo;
  const hero = hasVideo ? (
    <ProductVideoHero
      slug={product.slug}
      eyebrow={backTitle}
      title={catalogEntry ? catalogEntry.faName : t(product.name, locale)}
    />
  ) : null;

  const breadcrumbs = (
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
  );

  if (catalogEntry) {
    const applicationItems = catalogEntry.applications
      .split("·")
      .map((item) => item.trim())
      .filter(Boolean);

    return (
      <DepartmentFrame locale={locale}>
        {hero}
        <PageContent width="6xl" variant="soft">
          {breadcrumbs}

          <header className="mt-10 max-w-3xl md:mt-14">
            <Copy
              as="h1"
              locale={locale}
              text={catalogEntry.faName}
              className={typo.sectionTitle}
            />
            <p
              dir="ltr"
              className="mt-2 inline-block font-mono text-xs tracking-wide text-cyan/75 sm:text-sm"
            >
              {catalogEntry.enName}
            </p>

            <div className="mt-7 space-y-5">
              {catalogEntry.descriptions.map((paragraph, idx) => (
                <Copy
                  key={idx}
                  locale={locale}
                  text={paragraph}
                  className={typo.bodyOnDarkSm}
                />
              ))}
            </div>
          </header>

          <section className="mt-12 max-w-3xl">
            <Copy
              as="h2"
              locale={locale}
              text="ویژگی‌های کاربردی"
              className={typo.subsectionTitle}
            />
            <div className="mt-4 border-s-2 border-cyan/60 bg-white/[0.025] px-5 py-4">
              <Copy
                locale={locale}
                text={catalogEntry.practicalFeatures}
                className={typo.bodyOnDarkSm}
              />
            </div>
          </section>

          <section className="mt-14">
            <Copy
              as="h2"
              locale={locale}
              text="نمودار نمایه انتخاب"
              className={typo.subsectionTitle}
            />
            <CatalogProfileChart metrics={catalogEntry.metrics} locale={locale} />
          </section>

          <section className="mt-14 max-w-4xl">
            <Copy
              as="h2"
              locale={locale}
              text="کاربرد"
              className={typo.subsectionTitle}
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {applicationItems.map((item) => (
                <span
                  key={item}
                  className="border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs leading-6 text-mist/85 sm:text-sm"
                >
                  <BidiText text={item} />
                </span>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <Copy
              as="h2"
              locale={locale}
              text="جدول مشخصات"
              className={typo.subsectionTitle}
            />
            <CatalogSpecTable rows={catalogEntry.specs} locale={locale} />
          </section>

          <div className="mt-10">
            <DatasheetLink locale={locale} url={product.datasheetUrl} />
          </div>
        </PageContent>
      </DepartmentFrame>
    );
  }

  const heroMedia = media
    ? { ...media, sizes: "(max-width: 768px) 92vw, 560px" }
    : null;
  const specs = [
    [t(departmentUi.specColumn, locale)],
    ...t(product.specs, locale).map((item) => [item]),
  ];
  const sections: { label: string; text: string }[] = [
    { label: t(departmentUi.application, locale), text: t(product.application, locale) },
    { label: t(departmentUi.types, locale), text: t(product.types, locale) },
    { label: t(departmentUi.sizes, locale), text: t(product.sizes, locale) },
  ];

  return (
    <DepartmentFrame locale={locale}>
      {hero}
      <PageContent width="6xl" variant="soft">
        {breadcrumbs}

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

        <section className="mt-12">
          <Copy
            as="h2"
            locale={locale}
            text={t(departmentUi.specs, locale)}
            className={typo.subsectionTitle}
          />
          <DepartmentSpecsTable rows={specs} locale={locale} />
        </section>

        <div className="mt-10">
          <DatasheetLink locale={locale} url={product.datasheetUrl} />
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
