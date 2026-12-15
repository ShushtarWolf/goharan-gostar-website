import { typo } from "@/components/layout/typography";
import HeroFrameStage from "@/components/pages/HeroFrameStage";

/**
 * Full-screen scroll-scrub hero with the page title over it. Same overlay recipe as the home hero:
 * a soft dark ellipse behind the copy plus the stage gradient, with a text shadow.
 */
export default function FrameHero({
  id,
  folder,
  mobileFolder,
  eyebrow,
  title,
  align = "center",
  noTextShadow = false,
}: {
  id: string;
  folder: string;
  mobileFolder: string;
  eyebrow: string;
  title: string;
  /** "bottom" keeps the copy off a subject (such as a face) in the middle of the frame. */
  align?: "center" | "bottom";
  /** Opt-out (highlighter-nib only): drop the text shadow and the soft dark ellipse behind the copy. */
  noTextShadow?: boolean;
}) {
  const place =
    align === "bottom" ? "justify-end pb-32 md:pb-36" : "justify-center";
  return (
    <HeroFrameStage id={id} folder={folder} mobileFolder={mobileFolder}>
      <div
        data-copy
        className={`relative z-10 flex h-full flex-col items-center px-6 text-center ${noTextShadow ? "" : "[text-shadow:0_2px_24px_rgba(0,0,0,0.6)]"} ${place}`}
      >
        {noTextShadow ? null : <div
          aria-hidden
          className={`pointer-events-none absolute left-1/2 h-[22rem] w-[min(100%,44rem)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(6,8,12,0.74)_0%,rgba(6,8,12,0.4)_48%,transparent_74%)] ${align === "bottom" ? "bottom-10" : "top-1/2 -translate-y-1/2"}`}
        />}
        <p data-typo className={`relative mb-5 ${typo.eyebrowCyan}`}>
          {eyebrow}
        </p>
        <h1 data-typo className={`relative max-w-3xl ${typo.heroTitle}`}>
          {title}
        </h1>
      </div>
    </HeroFrameStage>
  );
}
