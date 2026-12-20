import BidiText from "@/components/departments/BidiText";
import CatalogProfileChart from "@/components/departments/CatalogProfileChart";
import CatalogSpecTable from "@/components/departments/CatalogSpecTable";
import Copy from "@/components/departments/Copy";
import DatasheetLink from "@/components/departments/DatasheetLink";
import DepartmentFrame from "@/components/departments/DepartmentFrame";
import PageContent from "@/components/layout/PageContent";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import ProductVideoHero from "@/components/products/ProductVideoHero";
import type { CatalogProductEntry } from "@/content/catalog-specs";
import {
  departmentUi,
  departmentsPage,
  type DeptProduct,
} from "@/content/departments";
import { hasProductHero } from "@/content/product-hero-videos";
import { t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

/**
 * Preview-only clone of the Persian product page displaying the unified
 * 32-product Materials Catalog layout:
 * - Full-screen scroll-scrub ProductVideoHero (no product photos)
 * - Persian title + subtle English product name
 * - Two description paragraphs + practical features paragraph
 * - Selection-profile bar chart (نمودار نمایه انتخاب)
 * - Applications (کاربرد) + technical spec table (جدول مشخصات)
 * - Datasheet link
 *
 * Live product pages remain untouched until approved.
 */
export default function CatalogProductPreviewView({
  locale,
  product,
  entry,
  departmentTitle,
  departmentPath,
  backTitle,
  backPath,
}: {
  locale: Locale;
  product: DeptProduct;
  entry: CatalogProductEntry;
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
      title={entry.faName}
    />
  ) : null;

  const isVerbatim = entry.source === "verbatim";
  const applicationItems = entry.applications
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <DepartmentFrame locale={locale}>
      {hero}
      <PageContent width="6xl" variant="soft">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-cyan/25 bg-cyan/[0.06] px-4 py-2.5 text-xs text-mist/85">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              پیش‌نمایش کاتالوگ مواد (صفحه {entry.catalogPage} از ۳۲) — صفحه زنده تغییر نکرده است.
            </span>
            <span
              className={
                isVerbatim
                  ? "border border-cyan/40 bg-cyan/15 px-2 py-0.5 text-[11px] font-medium text-cyan"
                  : "border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-200"
              }
            >
              {isVerbatim ? "متن دقیق اسکرین‌شات" : "نگارش‌شده هم‌سبک"}
            </span>
          </div>
          <TransitionLink
            href={href(locale, "preview-catalog")}
            locale={locale}
            path="preview-catalog"
            className="shrink-0 font-medium text-cyan transition hover:text-mist"
          >
            فهرست ۳۲ پیش‌نمایش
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

        <header className="mt-10 max-w-3xl md:mt-14">
          <Copy
            as="h1"
            locale={locale}
            text={entry.faName}
            className={typo.sectionTitle}
          />
          <p
            dir="ltr"
            className="mt-2 inline-block font-mono text-xs tracking-wide text-cyan/75 sm:text-sm"
          >
            {entry.enName}
          </p>

          <div className="mt-7 space-y-5">
            {entry.descriptions.map((paragraph, idx) => (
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
              text={entry.practicalFeatures}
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
          <CatalogProfileChart metrics={entry.metrics} locale={locale} />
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
          <CatalogSpecTable rows={entry.specs} locale={locale} />
        </section>

        <div className="mt-10">
          <DatasheetLink locale={locale} url={product.datasheetUrl} />
        </div>
      </PageContent>
    </DepartmentFrame>
  );
}
