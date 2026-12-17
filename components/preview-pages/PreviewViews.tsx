import Copy from "@/components/departments/Copy";
import FamilySelector, { type FamilyChoice } from "@/components/departments/FamilySelector";
import GroupProductCards from "@/components/departments/GroupProductCards";
import IndustriesIndex from "@/components/industries/IndustriesIndex";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import FrameHero from "@/components/pages/FrameHero";
import HeroFrameStage from "@/components/pages/HeroFrameStage";
import { articlesFor } from "@/content/articles";
import {
  departmentProductPath,
  departmentsPage,
  getDepartment,
  getDepartmentGroup,
} from "@/content/departments";
import { newsFor } from "@/content/editorial";
import {
  libraryListTitle,
  publishedLibraryArticlesFor,
} from "@/content/published-articles";
import {
  catalogIntro,
  catalogs,
  faqItems,
  porousPlasticSections,
} from "@/content/site-pages";
import { ui } from "@/content/ui";
import { departmentProductPhoto } from "@/lib/departmentMedia";
import { localeDir, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import type { ReactNode } from "react";

/**
 * GC-8 preview redesigns of the remaining pages: same look as the company pages
 * (full-screen scroll-scrub video hero, then graphite bands). Content is the same as the live pages.
 * Frames: public/frames/page-* and dept-* (+ -m portrait crops), from /workspace/goharan-page-videos.
 */

const rowLink =
  "block text-lg leading-8 text-mist transition hover:text-cyan md:text-2xl md:leading-10 font-display";

function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div dir={localeDir(locale)} lang={locale}>
      <CompanyPageShell>{children}</CompanyPageShell>
    </div>
  );
}

function Band({
  children,
  soft = false,
  id,
  width = "max-w-3xl",
}: {
  children: ReactNode;
  soft?: boolean;
  id?: string;
  width?: string;
}) {
  return (
    <section
      id={id}
      data-typo-scene
      className={`relative scroll-mt-24 ${soft ? "bg-graphite-soft" : "bg-graphite"} ${typo.sectionX} py-24 md:py-36`}
    >
      <div className={`mx-auto ${width}`}>{children}</div>
    </section>
  );
}

export function ArticlesPreview({ locale }: { locale: Locale }) {
  const articles = articlesFor(locale);
  const library = publishedLibraryArticlesFor(locale);
  const empty = articles.length === 0 && library.length === 0;
  return (
    <Shell locale={locale}>
      <FrameHero
        id="articles-hero"
        folder="page-articles"
        mobileFolder="page-articles-m"
        eyebrow={locale === "fa" ? "علمی و آموزشی" : ui.brand}
        title={locale === "fa" ? "مقالات" : "Articles"}
      />
      <Band>
        {empty ? (
          <p className={typo.bodyOnDark}>
            {locale === "fa" ? "هنوز مقاله‌ای منتشر نشده است." : "No articles have been published yet."}
          </p>
        ) : (
          <ul>
            {library.map((a) => (
              <li key={a.slug} data-reveal className="border-t border-cyan/40 py-8 md:py-10">
                <p className={typo.eyebrowCyan}>{locale === "fa" ? a.categoryFa : a.category}</p>
                <TransitionLink href={href(locale, `articles/${a.slug}`)} className={`mt-3 ${rowLink}`}>
                  {libraryListTitle(a)}
                </TransitionLink>
                <p className={`${typo.stackSm} ${typo.bodyOnDark}`}>{a.excerpt}</p>
              </li>
            ))}
            {articles.map((a) => (
              <li key={a.slug} data-reveal className="border-t border-cyan/40 py-8 md:py-10">
                <p className={typo.eyebrowCyan}>{a.categoryFa}</p>
                <TransitionLink href={href(locale, `articles/${a.slug}`)} className={`mt-3 ${rowLink}`}>
                  {a.listTitle}
                </TransitionLink>
                <p className={`${typo.stackSm} ${typo.bodyOnDark}`}>{a.metaDescription}</p>
              </li>
            ))}
          </ul>
        )}
      </Band>
    </Shell>
  );
}

export function NewsPreview({ locale }: { locale: Locale }) {
  const items = newsFor(locale);
  return (
    <Shell locale={locale}>
      <FrameHero
        id="news-hero"
        folder="page-news"
        mobileFolder="page-news-m"
        eyebrow={ui.brand}
        title={t(ui.footerNav.news, locale)}
      />
      <Band>
        {items.length === 0 ? (
          <p className={typo.bodyOnDark}>
            {locale === "fa" ? "هنوز خبری منتشر نشده است." : "No news has been published yet."}
          </p>
        ) : (
          <ul>
            {items.map((item) => (
              <li key={item.slug} data-reveal className="border-t border-cyan/40 py-8 md:py-10">
                <time className={typo.eyebrowCyan} dateTime={item.dateIso}>
                  {item.dateFa}
                </time>
                <TransitionLink href={href(locale, `news/${item.slug}`)} className={`mt-3 ${rowLink}`}>
                  {item.title}
                </TransitionLink>
              </li>
            ))}
          </ul>
        )}
      </Band>
    </Shell>
  );
}

export function FaqPreview({ locale }: { locale: Locale }) {
  return (
    <Shell locale={locale}>
      <FrameHero
        id="faq-hero"
        folder="page-faq"
        mobileFolder="page-faq-m"
        eyebrow={ui.brand}
        title={t(ui.nav.faq, locale)}
      />
      {faqItems.map((item, i) => (
        <Band key={t(item.q, locale)} soft={i % 2 === 1}>
          <h2 data-typo className={`${typo.sectionTitle} !text-2xl md:!text-4xl`}>
            {t(item.q, locale)}
          </h2>
          <Copy
            as="p"
            locale={locale}
            text={t(item.a, locale)}
            className={`${typo.stackLg} ${typo.bodyOnDark}`}
          />
        </Band>
      ))}
    </Shell>
  );
}

export function CatalogsPreview({ locale }: { locale: Locale }) {
  return (
    <Shell locale={locale}>
      <FrameHero
        id="catalogs-hero"
        folder="page-catalogs"
        mobileFolder="page-catalogs-m"
        eyebrow={ui.brand}
        title={t(ui.nav.catalogs, locale)}
      />
      <Band>
        <div className="text-center">
          <Copy as="p" locale={locale} text={t(catalogIntro, locale)} className={typo.homeMission} />
          <ul className={typo.stackXl}>
            {catalogs.map((c) => (
              <li key={c.href} data-reveal>
                <a href={c.href} className={typo.linkCta} target="_blank" rel="noopener noreferrer">
                  {t(c.label, locale)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Band>
    </Shell>
  );
}

export function IndustriesPreview({ locale }: { locale: Locale }) {
  return (
    <Shell locale={locale}>
      <FrameHero
        id="industries-hero"
        folder="page-industries"
        mobileFolder="page-industries-m"
        eyebrow={ui.brand}
        title={t(ui.industriesPage.title, locale)}
      />
      <Band>
        <Copy
          as="p"
          locale={locale}
          text={t(ui.industriesPage.subtitle, locale)}
          className={`text-center ${typo.homeMission}`}
        />
      </Band>
      <Band soft width="max-w-6xl">
        <IndustriesIndex locale={locale} />
      </Band>
    </Shell>
  );
}

/** Hero copy is the live page's static typography; the dissolve effects stay off (956342d). */
export function DissolutionPreview({ locale }: { locale: Locale }) {
  return (
    <Shell locale={locale}>
      <HeroFrameStage id="dissolution-hero" folder="page-dissolution" mobileFolder="page-dissolution-m">
        <div
          data-copy
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.6)]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[min(100%,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(6,8,12,0.74)_0%,rgba(6,8,12,0.4)_48%,transparent_74%)]"
          />
          <h1 className="relative flex flex-col items-center gap-2">
            <span className="font-latin text-5xl font-bold tracking-tight text-[rgba(234,245,245,0.95)] md:text-7xl">
              Dissolution
            </span>
            <span className="font-display text-4xl font-bold text-[rgba(168,229,232,0.95)] md:text-6xl">
              انحلال
            </span>
          </h1>
          <p className="relative mt-5 text-sm text-[rgba(168,229,232,0.8)] md:text-base">
            <span className="font-latin">A fluid transformation</span>
            <span className="mx-2 text-[rgba(120,210,220,0.4)]" aria-hidden>
              |
            </span>
            <span className="font-display">تحولی در دل آب</span>
          </p>
        </div>
      </HeroFrameStage>
    </Shell>
  );
}

export function SinteredPreview({ locale }: { locale: Locale }) {
  return (
    <Shell locale={locale}>
      <FrameHero
        id="sintered-hero"
        folder="page-sintered-porous-plastic"
        mobileFolder="page-sintered-porous-plastic-m"
        eyebrow={ui.brand}
        title={t(ui.nav.material, locale)}
      />
      {porousPlasticSections.map((s, i) => (
        <Band key={t(s.title, locale)} soft={i % 2 === 1}>
          <div className="text-center">
            <h2 data-typo className={typo.sectionTitle}>
              {t(s.title, locale)}
            </h2>
            <Copy
              as="p"
              locale={locale}
              text={t(s.body, locale)}
              className={`mx-auto max-w-2xl ${typo.stackLg} ${typo.bodyOnDark} md:text-xl md:leading-10`}
            />
          </div>
        </Band>
      ))}
    </Shell>
  );
}

const crumb = "transition hover:text-mist";

export function BiodegradablePreview({ locale }: { locale: Locale }) {
  const department = getDepartment("biodegradable")!;
  const families: FamilyChoice[] = department.groups.map((group) => ({
    id: group.id,
    title: t(group.title, locale),
    intro: group.intro ? t(group.intro, locale) : "",
    products: group.products.map((product) => {
      const path = departmentProductPath(department.id, group.id, product.slug);
      return { slug: product.slug, name: t(product.name, locale), href: href(locale, path), path };
    }),
  }));
  return (
    <Shell locale={locale}>
      <FrameHero
        id="biodegradable-hero"
        folder="dept-biodegradable"
        mobileFolder="dept-biodegradable-m"
        eyebrow={t(departmentsPage.title, locale)}
        title={t(department.title, locale)}
      />
      <section data-typo-scene className={`relative bg-mist text-ink ${typo.sectionX} py-24 md:py-36`}>
        <div className="mx-auto max-w-4xl">
          <Copy
            as="p"
            locale={locale}
            text={t(department.hero, locale)}
            className="typo-section font-display text-xl font-normal leading-[1.8] text-ink md:text-3xl md:leading-[1.7]"
          />
        </div>
      </section>
      <Band soft width="max-w-6xl">
        <TransitionLink
          href={href(locale, "departments")}
          locale={locale}
          path="departments"
          className="mb-10 inline-block text-sm text-cyan transition hover:text-mist"
        >
          {t(departmentsPage.title, locale)}
        </TransitionLink>
        <FamilySelector locale={locale} families={families} label={t(department.title, locale)} />
      </Band>
    </Shell>
  );
}

export function MembranesPreview({ locale }: { locale: Locale }) {
  const department = getDepartment("industrial-membranes")!;
  return (
    <Shell locale={locale}>
      <FrameHero
        id="membranes-hero"
        folder="dept-industrial-membranes"
        mobileFolder="dept-industrial-membranes-m"
        eyebrow={t(departmentsPage.title, locale)}
        title={t(department.title, locale)}
      />
      <section data-typo-scene className={`relative bg-mist text-ink ${typo.sectionX} py-24 md:py-36`}>
        <div className="mx-auto max-w-4xl">
          <Copy
            as="p"
            locale={locale}
            text={t(department.hero, locale)}
            className="typo-section font-display text-xl font-normal leading-[1.8] text-ink md:text-3xl md:leading-[1.7]"
          />
        </div>
      </section>
      <Band soft width="max-w-6xl">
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
              href={href(locale, `preview-pages/departments/industrial-membranes/${group.id}`)}
              locale={locale}
              path={`preview-pages/departments/industrial-membranes/${group.id}`}
              className="flex min-h-36 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-8 text-center transition hover:border-cyan/45 hover:bg-cyan/10"
            >
              <h2 className="font-display text-xl font-semibold leading-snug text-mist md:text-2xl">
                {t(group.title, locale)}
              </h2>
            </TransitionLink>
          ))}
        </div>
      </Band>
    </Shell>
  );
}

export function MembraneGroupPreview({ locale, groupId }: { locale: Locale; groupId: string }) {
  const found = getDepartmentGroup("industrial-membranes", groupId)!;
  const cards = found.group.products.map((product) => ({
    product,
    media: departmentProductPhoto(product),
    path: departmentProductPath(found.department.id, found.group.id, product.slug),
  }));
  return (
    <Shell locale={locale}>
      <FrameHero
        id="membrane-group-hero"
        folder="dept-industrial-membranes"
        mobileFolder="dept-industrial-membranes-m"
        eyebrow={t(found.department.title, locale)}
        title={t(found.group.title, locale)}
      />
      <Band soft width="max-w-6xl">
        <nav className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm text-cyan">
          <TransitionLink href={href(locale, "departments")} locale={locale} path="departments" className={crumb}>
            {t(departmentsPage.title, locale)}
          </TransitionLink>
          <TransitionLink
            href={href(locale, "preview-pages/departments/industrial-membranes")}
            locale={locale}
            path="preview-pages/departments/industrial-membranes"
            className={crumb}
          >
            {t(found.department.title, locale)}
          </TransitionLink>
        </nav>
        <GroupProductCards locale={locale} cards={cards} />
      </Band>
    </Shell>
  );
}
