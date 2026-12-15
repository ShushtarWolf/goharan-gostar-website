import Copy from "@/components/departments/Copy";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import FrameHero from "@/components/pages/FrameHero";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import { MailIcon } from "@/components/pages/SocialIcons";
import { careerNote } from "@/content/site-pages";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";

export default function CareerView({ locale }: { locale: Locale }) {
  return (
    <CompanyPageShell>
      <FrameHero
        id="career-hero"
        folder="career-lab"
        mobileFolder="career-lab-m"
        eyebrow={ui.brand}
        title={t(ui.nav.career, locale)}
        align="bottom"
      />

      <section className={`relative bg-graphite ${typo.sectionX} py-24 md:py-40`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Copy
            as="p"
            locale={locale}
            text={t(careerNote, locale)}
            className={typo.homeMission}
          />
          <div data-reveal className={`${typo.stackXl} flex flex-col items-center gap-6`}>
            <a
              href={`mailto:${ui.contact.email}`}
              dir="ltr"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-cyan/35 px-6 py-3 text-base font-medium text-cyan transition hover:border-cyan hover:bg-cyan hover:text-graphite md:text-lg"
            >
              <MailIcon />
              <span>{ui.contact.email}</span>
            </a>
            <TransitionLink href={href(locale, "contact")} className={typo.linkCta}>
              {t(ui.ctaContact, locale)}
            </TransitionLink>
          </div>
        </div>
      </section>
    </CompanyPageShell>
  );
}
