import Copy from "@/components/departments/Copy";
import { typo } from "@/components/layout/typography";
import type { Locale } from "@/lib/i18n";

/** Same band as InnerPageHero, with room for the longer department ledes. */
export default function DepartmentHero({
  locale,
  eyebrow,
  title,
  lede,
}: {
  locale: Locale;
  eyebrow?: string;
  title: string;
  lede?: string;
}) {
  return (
    <section
      className={`relative flex min-h-[42vh] items-center overflow-hidden bg-graphite-soft md:min-h-[48vh] ${typo.sectionX} ${typo.sectionY}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,168,232,0.12),transparent_55%)]" />
      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {eyebrow ? (
          <Copy
            as="p"
            locale={locale}
            text={eyebrow}
            className={`mb-4 ${typo.eyebrowCyan}`}
          />
        ) : null}
        <Copy as="h1" locale={locale} text={title} className={typo.heroTitle} />
        {lede ? (
          <Copy
            as="p"
            locale={locale}
            text={lede}
            className={`mx-auto max-w-3xl ${typo.stackMd} ${typo.bodyOnDark}`}
          />
        ) : null}
      </div>
    </section>
  );
}
