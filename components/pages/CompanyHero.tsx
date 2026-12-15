import { typo } from "@/components/layout/typography";
import Copy from "@/components/departments/Copy";
import type { Locale } from "@/lib/i18n";

/**
 * Lighter hero for pages with no scroll video: same centered eyebrow + display title
 * on the graphite-soft band with the cyan glow the home page uses.
 */
export default function CompanyHero({
  locale,
  eyebrow,
  title,
  lead,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section
      className={`relative flex min-h-[48vh] items-center overflow-hidden bg-graphite-soft ${typo.sectionX} pb-20 pt-28 md:min-h-[54vh] md:pb-28 md:pt-36`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/35 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,168,232,0.14),transparent_58%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-cyan/10 blur-3xl"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center overflow-hidden text-center">
        <p data-typo className={`mb-5 ${typo.eyebrowCyan}`}>
          {eyebrow}
        </p>
        <h1 data-typo className={typo.heroTitle}>
          {title}
        </h1>
        {lead ? (
          <Copy
            as="p"
            locale={locale}
            text={lead}
            className={`max-w-2xl ${typo.stackMd} ${typo.bodyOnDarkSm}`}
          />
        ) : null}
      </div>
    </section>
  );
}
