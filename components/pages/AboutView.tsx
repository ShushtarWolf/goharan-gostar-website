import Copy from "@/components/departments/Copy";
import FrameHero from "@/components/pages/FrameHero";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import ContactCta from "@/components/pages/ContactCta";
import { aboutPage } from "@/content/about";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";

/**
 * About-page scroll hero: a video made for this page (inside a film-converting machine).
 * public/frames/about-factory (960x540) + about-factory-m (540x960 portrait crop for phones).
 * The earlier GcRW0 disc frames are kept in the repo. Regenerate with scripts/extract-page-hero-frames.sh.
 */
const HERO_FRAMES = "about-factory";

function section(id: string) {
  const s = aboutPage.sections.find((x) => x.id === id);
  if (!s) throw new Error(`about section missing: ${id}`);
  return s;
}

/** "Sintering to produce…" → ["Sintering", "to produce…"]; falls back to the whole line. */
function splitLead(text: string, locale: Locale): [string, string] {
  const sep = locale === "fa" ? " برای " : " to ";
  const i = text.indexOf(sep);
  if (i < 1) return ["", text];
  return [text.slice(0, i), text.slice(i + 1)];
}

export default function AboutView({ locale }: { locale: Locale }) {
  const mission = section("mission");
  const vision = section("vision");
  const tech = section("technologies");
  const industries = section("industries");
  const team = section("team");
  const ceo = section("ceo-message");
  const intro = t(aboutPage.intro, locale);
  const techBullets = t(tech.bullets!, locale);

  return (
    <CompanyPageShell>
      <FrameHero
        id="about-hero"
        folder={HERO_FRAMES}
        mobileFolder={`${HERO_FRAMES}-m`}
        eyebrow={`${t(ui.company, locale)} · ${ui.brand}`}
        title={t(ui.nav.about, locale)}
      />

      {/* Intro on the light band, like the home page intro */}
      <section
        data-typo-scene
        className={`relative overflow-hidden bg-mist text-ink ${typo.sectionX} py-28 md:py-44`}
      >
        <div className="relative mx-auto max-w-4xl">
          <Copy
            as="p"
            locale={locale}
            text={intro[0]}
            className="typo-section font-display text-2xl font-normal leading-[1.7] text-ink md:text-4xl md:leading-[1.6]"
          />
          {intro.slice(1).map((p) => (
            <Copy
              key={p.slice(0, 24)}
              as="p"
              locale={locale}
              text={p}
              className={`${typo.stackXl} max-w-3xl text-base leading-9 text-ink/70 md:text-lg md:leading-10`}
            />
          ))}
        </div>
      </section>

      {/* Mission and vision */}
      <section
        data-typo-scene
        className={`relative bg-graphite ${typo.sectionX} py-28 md:py-44`}
      >
        <div className="relative mx-auto max-w-5xl">
          <div id={mission.id} className="scroll-mt-24">
            <p data-typo className={`mb-5 ${typo.eyebrowCyan}`}>
              {t(mission.title, locale)}
            </p>
            {t(mission.paragraphs!, locale).map((p) => (
              <Copy
                key={p.slice(0, 24)}
                as="h2"
                locale={locale}
                text={p}
                className={`max-w-4xl ${typo.homeMission}`}
              />
            ))}
          </div>
          <div
            id={vision.id}
            className={`${typo.stackXl} max-w-3xl scroll-mt-24 border-t border-cyan/40 pt-8 md:pt-10`}
          >
            <h3 data-typo className={`mb-4 ${typo.eyebrowCyan}`}>
              {t(vision.title, locale)}
            </h3>
            {t(vision.paragraphs!, locale).map((p) => (
              <Copy
                key={p.slice(0, 24)}
                as="p"
                locale={locale}
                text={p}
                className={typo.bodyOnDark}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Technologies and know-how */}
      <section
        id={tech.id}
        data-typo-scene
        className={`relative scroll-mt-24 bg-graphite-soft ${typo.sectionX} py-28 md:py-40`}
      >
        <div className="relative mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl overflow-hidden text-center">
            <h2 data-typo className={typo.sectionTitle}>
              {t(tech.title, locale)}
            </h2>
          </div>
          <ul className={`${typo.stackXl} grid gap-10 sm:grid-cols-2 md:gap-x-14 md:gap-y-14`}>
            {techBullets.map((b) => {
              const [lead, rest] = splitLead(b, locale);
              return (
                <li key={b.slice(0, 24)} data-reveal className="border-t border-cyan/40 pt-5">
                  {lead ? (
                    <p className={typo.subsectionTitle}>{lead}</p>
                  ) : null}
                  <p className="mt-2 text-base leading-8 text-mist/70 md:text-lg md:leading-9">
                    {rest}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section
        id={industries.id}
        data-typo-scene
        className={`relative scroll-mt-24 bg-graphite ${typo.sectionX} py-28 md:py-40`}
      >
        <div className="relative mx-auto flex max-w-3xl flex-col items-center overflow-hidden text-center">
          <h2 data-typo className={typo.sectionTitle}>
            {t(industries.title, locale)}
          </h2>
          {t(industries.paragraphs!, locale).map((p) => (
            <Copy
              key={p.slice(0, 24)}
              as="p"
              locale={locale}
              text={p}
              className={`${typo.stackLg} ${typo.bodyOnDark} md:text-xl md:leading-10`}
            />
          ))}
          <div className={`${typo.stackXl} flex flex-wrap items-center justify-center gap-x-10 gap-y-4`}>
            <TransitionLink href={href(locale, "industries")} className={typo.linkCta}>
              {t(ui.nav.industries, locale)}
            </TransitionLink>
            <TransitionLink href={href(locale, "applications")} className={typo.linkCta}>
              {t(ui.nav.applications, locale)}
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* Team expertise */}
      <section
        id={team.id}
        data-typo-scene
        className={`relative scroll-mt-24 bg-graphite-soft ${typo.sectionX} py-28 md:py-40`}
      >
        <div className="relative mx-auto max-w-3xl overflow-hidden">
          <p data-typo className={`mb-5 ${typo.eyebrowCyan}`}>
            {t(team.title, locale)}
          </p>
          {t(team.paragraphs!, locale).map((p) => (
            <Copy
              key={p.slice(0, 24)}
              as="p"
              locale={locale}
              text={p}
              className={`${typo.homeMission} !text-xl md:!text-3xl`}
            />
          ))}
        </div>
      </section>

      {/* CEO message on the light band */}
      <section
        id={ceo.id}
        data-typo-scene
        className={`relative scroll-mt-24 overflow-hidden bg-mist text-ink ${typo.sectionX} py-28 md:py-44`}
      >
        <div className="relative mx-auto max-w-4xl">
          <p data-typo className={`mb-6 ${typo.eyebrowCyan}`}>
            {t(ceo.title, locale)}
          </p>
          <div className="space-y-7 border-s-2 border-cyan ps-6 md:ps-10">
            {t(ceo.paragraphs!, locale).map((p, i) => (
              <Copy
                key={p.slice(0, 24)}
                as="p"
                locale={locale}
                text={p}
                className={
                  i === 0
                    ? "typo-section font-display text-xl font-normal leading-[1.8] text-ink md:text-3xl md:leading-[1.7]"
                    : "text-base leading-9 text-ink/70 md:text-lg md:leading-10"
                }
              />
            ))}
          </div>
        </div>
      </section>

      <ContactCta locale={locale} hidePhone />
    </CompanyPageShell>
  );
}
