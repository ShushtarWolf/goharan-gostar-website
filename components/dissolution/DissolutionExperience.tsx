"use client";

/**
 * Dissolution page — static typography only (all dissolve effects off).
 */

import type { Locale } from "@/lib/i18n";

export default function DissolutionExperience({ locale }: { locale: Locale }) {
  return (
    <section
      className="dissolution-experience relative flex min-h-[100svh] flex-col items-center justify-center bg-[var(--dissolve-abyss,#071b2b)] px-6 py-28 text-center text-[var(--dissolve-ice,#eaf5f5)]"
      aria-label={locale === "fa" ? "انحلال" : "Dissolution"}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(57,169,201,0.14), transparent 55%), linear-gradient(180deg, #071b2b 0%, #0d2b40 50%, #071b2b 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-5">
        <h1 className="flex flex-col items-center gap-2">
          <span className="font-latin text-5xl font-bold tracking-tight text-[rgba(234,245,245,0.95)] md:text-7xl">
            Dissolution
          </span>
          <span className="font-display text-4xl font-bold text-[rgba(168,229,232,0.95)] md:text-6xl">
            انحلال
          </span>
        </h1>

        <p className="text-sm text-[rgba(168,229,232,0.8)] md:text-base">
          <span className="font-latin">A fluid transformation</span>
          <span className="mx-2 text-[rgba(120,210,220,0.4)]" aria-hidden>
            |
          </span>
          <span className="font-display">تحولی در دل آب</span>
        </p>
      </div>
    </section>
  );
}
