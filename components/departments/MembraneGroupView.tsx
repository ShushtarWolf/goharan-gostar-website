import BidiText from "@/components/departments/BidiText";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import FrameHero from "@/components/pages/FrameHero";
import {
  departmentProductPath,
  departmentsPage,
  getDepartmentGroup,
} from "@/content/departments";
import { asset } from "@/lib/asset";
import { localeDir, t, type Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

/**
 * Preview redesign of an industrial-membranes group page: its own scroll-scrub video hero
 * (public/frames/group-<id> + -m) and product cards with dark-teal generated images
 * (public/images/group-cards/<slug>.webp, 960x720, full-bleed 4:3). Cards link to the live product pages.
 */
export default function GroupPreview({ locale, groupId }: { locale: Locale; groupId: string }) {
  const found = getDepartmentGroup("industrial-membranes", groupId)!;
  const folder = `group-${found.group.id}`;
  const crumb = "transition hover:text-mist";
  return (
    <div dir={localeDir(locale)} lang={locale}>
      <CompanyPageShell>
        <FrameHero
          id="group-hero"
          folder={folder}
          mobileFolder={`${folder}-m`}
          eyebrow={t(found.department.title, locale)}
          title={t(found.group.title, locale)}
        />
        <section className={`relative bg-graphite-soft ${typo.sectionX} py-20 md:py-32`}>
          <div className="mx-auto max-w-6xl">
            <nav className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm text-cyan">
              <TransitionLink href={href(locale, "departments")} locale={locale} path="departments" className={crumb}>
                {t(departmentsPage.title, locale)}
              </TransitionLink>
              <TransitionLink
                href={href(locale, "departments/industrial-membranes")}
                locale={locale}
                path="departments/industrial-membranes"
                className={crumb}
              >
                {t(found.department.title, locale)}
              </TransitionLink>
            </nav>
            <div className="grid gap-8 sm:grid-cols-2">
              {found.group.products.map((product) => {
                const path = departmentProductPath(found.department.id, found.group.id, product.slug);
                const name = t(product.name, locale);
                const intro = t(product.intro, locale);
                return (
                  <TransitionLink
                    key={product.slug}
                    href={href(locale, path)}
                    locale={locale}
                    path={path}
                    data-reveal
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-cyan/35 hover:bg-white/[0.06]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset(`/images/group-cards/${product.slug}.webp`)}
                        alt={name}
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h2 className="mt-5 px-6 font-display text-xl text-mist md:text-2xl">
                      {locale === "fa" ? <BidiText text={name} /> : name}
                    </h2>
                    <p className={`mt-3 line-clamp-3 px-6 pb-6 ${typo.bodyOnDark}`}>
                      {locale === "fa" ? <BidiText text={intro} /> : intro}
                    </p>
                  </TransitionLink>
                );
              })}
            </div>
          </div>
        </section>
      </CompanyPageShell>
    </div>
  );
}
