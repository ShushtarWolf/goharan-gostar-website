import { homeCopy } from "@/content/home";
import { href } from "@/lib/paths";
import { t, type Locale } from "@/lib/i18n";
import { typo } from "@/components/layout/typography";
import FrameStage from "@/components/FrameStage";
import TransitionLink from "@/components/motion/TransitionLink";

/** Frame folders: pipette/sampler-tip scrub for membranes, graded PVA film for the biodegradable chapter. */
const MEMBRANE_FRAMES = "T3KVy";
const PVA_FRAMES = "pva-film";
const PVA_FRAME_COUNT = 60;
/** Portrait-cropped PVA frames (540x960) shown full-screen on phones. */
const PVA_FRAMES_MOBILE = "pva-film-m";

const copyClass =
  "relative z-10 flex h-full flex-col items-center justify-center px-6 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]";

/**
 * "Our solutions" as two cinematic chapters (replaces the HomeSolutions tab switcher).
 * Each chapter is a FrameStage, so it uses the same scroll-scrub and memory release as the other scenes.
 */
export default function HomeSolutionsCinematic({
  locale,
  mobileFull = false,
}: {
  locale: Locale;
  /**
   * Preview: on phones the PVA chapter fills the screen with the portrait pva-film-m frames
   * (cover), with the copy overlaid on a dark gradient. Without it the live letterbox stays.
   */
  mobileFull?: boolean;
}) {
  const { membranes, pva } = homeCopy.solutionsChapters;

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
          <h2 data-typo className={`max-w-3xl ${typo.heroTitle} md:text-6xl lg:text-6xl`}>
            {t(membranes.title, locale)}
          </h2>
          <p data-typo className={`max-w-xl ${typo.stackMd} ${typo.bodyOnDarkSm}`}>
            {t(membranes.line, locale)}
          </p>
          <TransitionLink
            href={href(locale, "departments/industrial-membranes")}
            className={`${typo.stackLg} inline-block ${typo.linkCta}`}
          >
            {t(membranes.cta, locale)}
          </TransitionLink>
        </div>
      </FrameStage>

      <FrameStage
        folder={PVA_FRAMES}
        mobileFolder={mobileFull ? PVA_FRAMES_MOBILE : undefined}
        frames={PVA_FRAME_COUNT}
        id="solutions-pva"
        mobileContain={!mobileFull}
      >
        <div
          data-copy
          className={mobileFull ? copyClass : `${copyClass} max-md:justify-end max-md:pb-32`}
        >
          {mobileFull && (
            <>
              {/* Readability layer as on the company-page heroes: a soft dark ellipse behind the copy (the stage gradient stays). */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[min(100%,44rem)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(6,8,12,0.74)_0%,rgba(6,8,12,0.4)_48%,transparent_74%)] md:hidden"
              />
            </>
          )}
          <span
            data-goo-hold
            aria-hidden
            className="pointer-events-none absolute bottom-28 left-1/2 h-2 w-28 -translate-x-1/2"
          />
          <h2 data-typo className={`max-w-3xl ${typo.heroTitle} md:text-6xl lg:text-6xl`}>
            {t(pva.title, locale)}
          </h2>
          <p data-typo className={`max-w-xl ${typo.stackMd} ${typo.bodyOnDarkSm}`}>
            {t(pva.line, locale)}
          </p>
          <TransitionLink
            href={href(locale, "departments/biodegradable")}
            className={`${typo.stackLg} inline-block ${typo.linkCta}`}
          >
            {t(pva.cta, locale)}
          </TransitionLink>
        </div>
      </FrameStage>
    </>
  );
}
