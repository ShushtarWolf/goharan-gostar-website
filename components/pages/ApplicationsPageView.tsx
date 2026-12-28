import FrameHero from "@/components/pages/FrameHero";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import ContactCta from "@/components/pages/ContactCta";
import { APPS } from "@/content/applications";
import { typo } from "@/components/layout/typography";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";

/**
 * Hero video slot: public/frames/applications-flow (+ -m for phones), a continuous macro flow of
 * products in use (sampler tip filter, device vent, dissolving PVA film).
 * Rebuild with scripts/extract-page-hero-frames.sh <mp4> applications-flow.
 */
const HERO_FRAMES = "applications-flow";

export default function ApplicationsPageView({ locale }: { locale: Locale }) {
  return (
    <CompanyPageShell>
      <FrameHero
        id="applications-hero"
        folder={HERO_FRAMES}
        mobileFolder={`${HERO_FRAMES}-m`}
        eyebrow={ui.brand}
        title={t(ui.nav.applications, locale)}
      />

      <section className={`relative bg-graphite ${typo.sectionX} py-24 md:py-40`}>
        <ul className="mx-auto grid max-w-6xl gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:gap-y-20">
          {APPS.map((a) => (
            <li key={a.title.en} data-reveal className="border-t border-cyan/40 pt-6">
              <h2 className="typo-sub font-display text-2xl font-medium leading-snug text-mist md:text-3xl">
                {t(a.title, locale)}
              </h2>
              <p className={`mt-4 ${typo.bodyOnDark}`}>{t(a.body, locale)}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta locale={locale} hidePhone />
    </CompanyPageShell>
  );
}
