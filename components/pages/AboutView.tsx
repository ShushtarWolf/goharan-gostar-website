import Copy from "@/components/departments/Copy";
import FrameStage from "@/components/FrameStage";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import CompanyPageShell from "@/components/pages/CompanyPageShell";
import ContactCta from "@/components/pages/ContactCta";
import { aboutPage } from "@/content/about";
import { ui } from "@/content/ui";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";

/**
 * About-page scroll hero: the medical-grade porous disc frames (GcRW0). Not used on the live
 * home page right now, and it shows filtration through a porous part, which is what the page's
 * intro describes. Swap the folder here to try another sequence (sUOZV, ggT4W, T3KVy, pva-film).
 */
const HERO_FRAMES = "GcRW0";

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

const copyClass =
  "relative z-10 flex h-full flex-col items-center justify-center px-6 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]";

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
      <FrameStage folder={HERO_FRAMES} eager id="about-hero" mobileContain>
        <div data-copy className={`${copyClass} max-md:justify-end max-md:pb-32`}>
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[min(100%,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(6,8,12,0.72)_0%,rgba(6,8,12,0.38)_48%,transparent_74%)] max-md:hidden"
          />
          <p data-typo className={`relative mb-5 ${typo.eyebrowCyan}`}>
            {t(ui.company, locale)} · {ui.brand}
          </p>
          <h1 data-typo className={`relative max-w-3xl ${typo.heroTitle}`}>
            {t(ui.nav.about, locale)}
          </h1>
        </div>
      </FrameStage>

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

      <ContactCta locale={locale} />
    </CompanyPageShell>
  );
}
