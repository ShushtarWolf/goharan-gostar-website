import type { ReactNode } from "react";
import { frameUrl } from "@/components/FrameStage";

/**
 * Full-bleed scroll-scrub hero for the company pages: the frames always COVER the whole
 * screen (phones and desktop), on a sticky 100vh stage inside a 185vh track.
 * `mobileFolder` holds portrait-cropped frames that are loaded on phones, so cover looks right at 390px.
 * Wired by CompanyPageShell (same data attributes as FrameStage).
 */
export default function HeroFrameStage({
  folder,
  mobileFolder,
  id,
  children,
}: {
  folder: string;
  mobileFolder?: string;
  id: string;
  children: ReactNode;
}) {
  const poster = frameUrl(folder, 0);
  const posterMobile = frameUrl(mobileFolder ?? folder, 0);
  return (
    <section
      data-frame-section
      data-folder={folder}
      data-folder-mobile={mobileFolder}
      data-eager="true"
      data-id={id}
      className="relative h-[185vh] bg-graphite"
    >
      <div
        data-frame-stage
        className="sticky top-0 h-screen overflow-hidden bg-graphite bg-cover bg-center bg-[image:var(--poster)] max-md:bg-[image:var(--poster-m)]"
        style={
          {
            "--poster": `url(${poster})`,
            "--poster-m": `url(${posterMobile})`,
          } as React.CSSProperties
        }
      >
        <canvas className="absolute inset-0 h-full w-full" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/55 to-graphite/25" />
        {children}
      </div>
    </section>
  );
}
