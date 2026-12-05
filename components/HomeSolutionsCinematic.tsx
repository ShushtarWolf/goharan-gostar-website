import { homeCopy } from "@/content/home";
import { membraneGroups } from "@/content/departments";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";
import { typo } from "@/components/layout/typography";
import FrameStage from "@/components/FrameStage";
import TransitionLink from "@/components/motion/TransitionLink";

/** Frame folders: pipette/sampler-tip scrub for membranes, graded PVA film for the biodegradable chapter. */
const MEMBRANE_FRAMES = "T3KVy";
const PVA_FRAMES = "pva-film";
const PVA_FRAME_COUNT = 60;

const copyClass =
  "relative z-10 flex h-full flex-col items-center justify-center px-6 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]";

const buttonClass =
  "inline-block rounded-full border border-cyan px-8 py-3 text-sm font-medium text-cyan transition hover:bg-cyan hover:text-graphite md:text-base";

/**
 * "Our solutions" as two cinematic chapters (replaces the HomeSolutions tab switcher).
 * Each chapter is a FrameStage, so it uses the same scroll-scrub and memory release as the other scenes.
 */
export default function HomeSolutionsCinematic({ locale }: { locale: Locale }) {
  const { membranes, pva } = homeCopy.solutionsChapters;
  const groups = membraneGroups();

  return (
    <>
      <section
        id="solutions"
        data-typo-scene
        className={`relative bg-graphite ${typo.sectionX} pb-16 pt-24 md:pb-20 md:pt-32`}
      >
        <div data-copy className="relative z-10 mx-auto max-w-3xl overflow-hidden text-center">
          <h2 data-typo className={typo.sectionTitle}>
            {t(homeCopy.solutionsTitle, locale)}
          </h2>
        </div>
      </section>

      {/* The bottom nav "Applications" item links to /#solutions-applications */}
      <span id="solutions-applications" aria-hidden className="block h-0" />
      <FrameStage folder={MEMBRANE_FRAMES} id="solutions-membranes">
        <div data-copy className={copyClass}>
          <span
            data-goo-hold
            aria-hidden
            className="pointer-events-none absolute bottom-28 left-1/2 h-2 w-28 -translate-x-1/2"
          />
          <p className={`mb-4 ${typo.eyebrowCyan}`}>{t(membranes.number, locale)}</p>
          <h2 data-typo className={`max-w-3xl ${typo.heroTitle} md:text-6xl lg:text-6xl`}>
            {t(membranes.title, locale)}
          </h2>
          <p data-typo className={`max-w-xl ${typo.stackMd} ${typo.bodyOnDarkSm}`}>
            {t(membranes.line, locale)}
          </p>
          <ul
            aria-label={t(membranes.chipsLabel, locale)}
            className={`${typo.stackMd} flex max-w-3xl flex-wrap justify-center gap-2 md:gap-2.5`}
          >
            {groups.map((group) => (
              <li key={group.id}>
                <TransitionLink
                  href={href(locale, `departments/industrial-membranes/${group.id}`)}
                  className="inline-block rounded-full border border-white/25 bg-graphite/60 px-3 py-1.5 text-xs text-mist/90 transition hover:border-cyan hover:text-cyan md:px-4 md:text-sm"
                >
                  {t(group.title, locale)}
                </TransitionLink>
              </li>
            ))}
          </ul>
          <TransitionLink
            href={href(locale, "departments/industrial-membranes")}
            className={`${typo.stackMd} ${buttonClass}`}
          >
            {t(membranes.cta, locale)}
          </TransitionLink>
        </div>
      </FrameStage>

      <FrameStage folder={PVA_FRAMES} frames={PVA_FRAME_COUNT} id="solutions-pva">
        <div data-copy className={copyClass}>
          <span
            data-goo-hold
            aria-hidden
            className="pointer-events-none absolute bottom-28 left-1/2 h-2 w-28 -translate-x-1/2"
          />
          <p className={`mb-4 ${typo.eyebrowCyan}`}>{t(pva.number, locale)}</p>
          <h2 data-typo className={`max-w-3xl ${typo.heroTitle} md:text-6xl lg:text-6xl`}>
            {t(pva.title, locale)}
          </h2>
          <p data-typo className={`max-w-xl ${typo.stackMd} ${typo.bodyOnDarkSm}`}>
            {t(pva.line, locale)}
          </p>
          <TransitionLink
            href={href(locale, "departments/biodegradable")}
            className={`${typo.stackMd} ${buttonClass}`}
          >
            {t(pva.cta, locale)}
          </TransitionLink>
        </div>
      </FrameStage>
    </>
  );
}
