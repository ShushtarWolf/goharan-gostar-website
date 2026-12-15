import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import FrameHero from "@/components/pages/FrameHero";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import ContactActions from "@/components/pages/ContactActions";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";

export default function ContactView({ locale }: { locale: Locale }) {
  const fc = ui.footerContact;
  const offices = [t(ui.contact.iran, locale), t(fc.factory, locale), t(fc.turkey, locale)];

  return (
    <CompanyPageShell>
      <FrameHero
        id="contact-hero"
        folder="contact-phone"
        mobileFolder="contact-phone-m"
        eyebrow={ui.brand}
        title={t(ui.contact.title, locale)}
      />

      <section className={`relative bg-graphite ${typo.sectionX} py-24 md:py-36`}>
        <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2 md:gap-20">
          <div>
            <p data-reveal className={`mb-6 ${typo.eyebrowCyan}`}>
              {t(fc.heading, locale)}
            </p>
            <ul className="space-y-6">
              {offices.map((line) => (
                <li
                  key={line.slice(0, 20)}
                  data-reveal
                  className="border-t border-cyan/40 pt-5 text-lg leading-9 text-mist/85 md:text-xl md:leading-10"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p data-reveal className={`mb-6 ${typo.eyebrowCyan}`}>
              {locale === "fa" ? "تلفن و ایمیل" : "Phone & email"}
            </p>
            <ul className="space-y-4">
              {fc.phonesIran.map((phone) => (
                <li key={phone} data-reveal className="border-t border-cyan/40 pt-5">
                  <a
                    href={`tel:${phone}`}
                    dir="ltr"
                    className={`inline-block font-display text-2xl text-mist transition hover:text-cyan md:text-3xl`}
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li data-reveal className="border-t border-cyan/40 pt-5">
                <a
                  href={`mailto:${ui.contact.email}`}
                  dir="ltr"
                  className="inline-block break-all font-display text-xl text-mist transition hover:text-cyan md:text-2xl"
                >
                  {ui.contact.email}
                </a>
              </li>
            </ul>
            <div data-reveal className="mt-10">
              <ContactActions locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section className={`relative bg-graphite-soft ${typo.sectionX} py-16 text-center md:py-20`}>
        <div className="mx-auto max-w-3xl">
          <TransitionLink href={href(locale, "catalogs")} className={`inline-block ${typo.linkCta}`}>
            {t(ui.nav.catalogs, locale)}
          </TransitionLink>
        </div>
      </section>
    </CompanyPageShell>
  );
}
