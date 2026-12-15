import Copy from "@/components/departments/Copy";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import FrameHero from "@/components/pages/FrameHero";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale, type Localized } from "@/lib/i18n";

/**
 * The source site has no body copy for this page (see responsibilityNote in content/site-pages.ts),
 * so the preview shows a neutral holding line instead of the internal TODO text. Needs client content.
 */
const holdingLine: Localized<string> = {
  fa: "محتوای این صفحه به‌زودی منتشر می‌شود.",
  en: "Content for this page will be published soon.",
};

export default function ResponsibilityView({ locale }: { locale: Locale }) {
  return (
    <CompanyPageShell>
      <FrameHero
        id="responsibility-hero"
        folder="responsibility-water"
        mobileFolder="responsibility-water-m"
        eyebrow={ui.brand}
        title={t(ui.nav.responsibility, locale)}
      />

      <section className={`relative bg-graphite ${typo.sectionX} py-24 md:py-40`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Copy as="p" locale={locale} text={t(holdingLine, locale)} className={typo.homeMission} />
          <div data-reveal className={`${typo.stackXl} flex flex-wrap items-center justify-center gap-x-10 gap-y-4`}>
            <TransitionLink href={href(locale, "about")} className={typo.linkCta}>
              {t(ui.nav.about, locale)}
            </TransitionLink>
            <TransitionLink href={href(locale, "contact")} className={typo.linkCta}>
              {t(ui.ctaContact, locale)}
            </TransitionLink>
          </div>
        </div>
      </section>
    </CompanyPageShell>
  );
}
