"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BidiText from "@/components/departments/BidiText";
import type { CatalogMetric } from "@/content/catalog-specs";
import type { Locale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CatalogProfileChart({
  metrics,
  locale,
}: {
  metrics: CatalogMetric[];
  locale: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isRtl = locale === "fa";

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bars = root.querySelectorAll<HTMLElement>("[data-bar-fill]");
      const rows = root.querySelectorAll<HTMLElement>("[data-bar-row]");
      gsap.set(rows, { opacity: 0, y: 10 });
      gsap.set(bars, {
        scaleX: 0,
        transformOrigin: isRtl ? "right center" : "left center",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
        },
      });
      tl.to(rows, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
      }).to(
        bars,
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: "power3.out",
        },
        0.08,
      );
    },
    { scope: ref, dependencies: [isRtl] },
  );

  return (
    <div
      ref={ref}
      className="mt-5 max-w-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-xs text-mist/50">
        <span>شاخص عملکرد</span>
        <span className="tabular-nums">مقیاس ۰ تا ۱۰۰</span>
      </div>

      <div className="space-y-4">
        {metrics.map((metric) => {
          const clamped = Math.max(0, Math.min(100, metric.value));
          return (
            <div key={metric.label} data-bar-row className="space-y-2">
              <div className="flex items-baseline justify-between gap-3 text-sm leading-6">
                <span className="min-w-0 font-medium text-mist/90">
                  {locale === "fa" ? <BidiText text={metric.label} /> : metric.label}
                </span>
                <span className="shrink-0 tabular-nums text-xs sm:text-sm">
                  <span className="font-semibold text-cyan">{clamped}</span>
                  <span className="text-mist/40"> / 100</span>
                </span>
              </div>

              <div
                role="progressbar"
                aria-label={metric.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={clamped}
                className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
              >
                <div
                  data-bar-fill
                  style={{ width: `${clamped}%` }}
                  className="h-full rounded-full bg-gradient-to-l from-cyan via-[#00a8e8] to-[#0a3d7a] shadow-[0_0_12px_rgba(0,168,232,0.3)]"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
