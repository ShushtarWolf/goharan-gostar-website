import type { CSSProperties, ReactNode } from "react";
import { asset } from "@/lib/asset";

/** Tall track ≈ 1.85× viewport; sticky stage is 100vh (no GSAP pin). */
export const FRAME_TRACK_CLASS = "relative h-[185vh] bg-graphite";

export function frameUrl(folder: string, index: number) {
  return asset(`/frames/${folder}/${String(index).padStart(3, "0")}.webp`);
}

export default function FrameStage({
  folder,
  eager,
  children,
  id,
  frames,
  mobileContain,
  mobileFolder,
}: {
  folder: string;
  eager?: boolean;
  /** Frame count when it is not the default 48. */
  frames?: number;
  children: ReactNode;
  id: string;
  /**
   * On narrow/portrait viewports, letterbox the 16:9 frames (contain) so a
   * wide subject stays visible, and lengthen the scrub track a little.
   * Desktop cover-crop is unchanged.
   */
  mobileContain?: boolean;
  /**
   * Portrait-cropped frame folder (e.g. "<folder>-m") used on phones (<768px), drawn as cover
   * so the scene fills the screen. Desktop keeps `folder`.
   */
  mobileFolder?: string;
}) {
  const poster = frameUrl(folder, 0);
  const posterMobile = mobileFolder ? frameUrl(mobileFolder, 0) : poster;
  return (
    <section
      data-frame-section
      data-folder={folder}
      data-folder-mobile={mobileFolder}
      data-eager={eager ? "true" : undefined}
      data-id={id}
      data-frames={frames}
      data-mobile-contain={mobileContain ? "true" : undefined}
      className={
        mobileContain
          ? "relative h-[185vh] max-md:h-[280vh] bg-graphite"
          : FRAME_TRACK_CLASS
      }
    >
      <div
        data-frame-stage
        className={
          mobileFolder
            ? "sticky top-0 h-screen overflow-hidden bg-graphite bg-cover bg-center bg-[image:var(--poster)] max-md:bg-[image:var(--poster-m)]"
            : mobileContain
              ? "sticky top-0 h-screen overflow-hidden bg-graphite bg-cover bg-center max-md:bg-contain max-md:bg-[center_28%]"
              : "sticky top-0 h-screen overflow-hidden bg-graphite"
        }
        style={
          mobileFolder
            ? ({
                "--poster": `url(${poster})`,
                "--poster-m": `url(${posterMobile})`,
              } as CSSProperties)
            : {
                backgroundImage: `url(${poster})`,
                ...(mobileContain
                  ? {}
                  : { backgroundSize: "cover", backgroundPosition: "center" }),
              }
        }
      >
        <canvas className="absolute inset-0 h-full w-full" aria-hidden />
        <div
          className={
            mobileContain
              ? "pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 via-35% to-transparent md:from-graphite md:via-graphite/55 md:via-50% md:to-graphite/25"
              : "pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/55 to-graphite/25"
          }
        />
        {children}
      </div>
    </section>
  );
}
