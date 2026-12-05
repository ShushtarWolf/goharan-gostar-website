import type { ReactNode } from "react";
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
}: {
  folder: string;
  eager?: boolean;
  /** Frame count when it is not the default 48. */
  frames?: number;
  children: ReactNode;
  id: string;
}) {
  const poster = frameUrl(folder, 0);
  return (
    <section
      data-frame-section
      data-folder={folder}
      data-eager={eager ? "true" : undefined}
      data-id={id}
      data-frames={frames}
      className={FRAME_TRACK_CLASS}
    >
      <div
        data-frame-stage
        className="sticky top-0 h-screen overflow-hidden bg-graphite"
        style={{
          backgroundImage: `url(${poster})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <canvas className="absolute inset-0 h-full w-full" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite via-graphite/55 to-graphite/25" />
        {children}
      </div>
    </section>
  );
}
