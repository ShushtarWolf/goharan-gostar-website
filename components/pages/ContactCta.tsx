import { homeCopy } from "@/content/home";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";

/** Closing band, same as the end of the home page: line, link, phone, email. */
export default function ContactCta({ locale, hidePhone = false }: { locale: Locale; hidePhone?: boolean }) {
  return (
    <section
      data-typo-scene
      className={`relative overflow-hidden bg-graphite-soft ${typo.sectionX} py-28 md:py-40`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(0,168,232,0.14),transparent_58%)]"
      />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center overflow-hidden text-center">
        <p data-typo className={`max-w-2xl ${typo.homeMission}`}>
          {t(homeCopy.ctaTitle, locale)}
        </p>
        <TransitionLink
          href={href(locale, "contact")}
          className={`${typo.stackXl} inline-block ${typo.linkCta}`}
        >
          {t(ui.ctaContact, locale)}
        </TransitionLink>
        <div
          className={`${typo.stackLg} flex flex-col items-center gap-3 text-sm text-mist/70 md:text-base`}
        >
          {!hidePhone && (
            <a href={`tel:${ui.contact.phoneIran}`} className="transition hover:text-cyan">
              <span className="me-2 text-mist/40">{locale === "fa" ? "ایران" : "Iran"}</span>
              <span dir="ltr">{ui.contact.phoneIran}</span>
            </a>
          )}
          <a
            href={`mailto:${ui.contact.email}`}
            className="transition hover:text-cyan"
            dir="ltr"
          >
            {ui.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
