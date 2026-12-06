"use client";

import TransitionLink from "@/components/motion/TransitionLink";
import { asset } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

type SideId = "biodegradable" | "industrial-membranes";

type Side = {
  id: SideId;
  title: string;
  chips: string[];
};

type Props = {
  locale: Locale;
  brand: string;
  pageTitle: string;
  biodegradable: Side;
  membranes: Side;
};

const POD = {
  balanced: asset("/departments/coffee-pod/hero-balanced.jpg"),
  biodegradable: asset("/departments/coffee-pod/pva-focus.jpg"),
  "industrial-membranes": asset("/departments/coffee-pod/filter-focus.jpg"),
} as const;

function SidePanel({
  side,
  locale,
  align,
}: {
  side: Side;
  locale: Locale;
  align: "start" | "end";
}) {
  const textAlign =
    align === "end" ? "text-end items-end" : "text-start items-start";

  return (
    <TransitionLink
      href={href(locale, `departments/${side.id}`)}
      locale={locale}
      path={`departments/${side.id}`}
      data-side={side.id}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`relative z-20 flex min-h-[18vh] w-full flex-1 flex-col justify-center gap-5 px-5 py-8 transition duration-500 md:min-h-0 md:gap-6 md:px-8 lg:px-12 ${textAlign}`}
    >
      <span
        data-slot="title"
        className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-mist transition duration-500 md:text-5xl lg:text-6xl xl:text-7xl"
      >
        {side.title}
      </span>
      <ul
        data-slot="meta"
        className={`flex max-w-sm flex-wrap gap-2.5 opacity-0 transition duration-500 md:max-w-md ${
          align === "end" ? "justify-end" : "justify-start"
        }`}
      >
        {side.chips.map((chip) => (
          <li
            key={chip}
            className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-sm font-semibold tracking-wide text-mist/90 md:px-5 md:py-2 md:text-base"
          >
            {chip}
          </li>
        ))}
      </ul>
      <span
        data-slot="meta"
        className="text-base font-bold tracking-[0.08em] text-cyan opacity-0 transition duration-500 md:text-lg"
      >
        {locale === "fa" ? "ورود به دپارتمان ←" : "Enter department →"}
      </span>
    </TransitionLink>
  );
}

/**
 * Split departments portal: two large side labels around a coffee-pod hero.
 * Hover/focus swaps the pod lighting between PVA wrap and porous filter.
 */
export default function DepartmentsPortal({
  locale,
  brand,
  pageTitle,
  biodegradable,
  membranes,
}: Props) {
  // Visual left/right stay fixed (left=membranes, right=biodegradable).
  const left = membranes;
  const right = biodegradable;

  return (
    <section
      className="departments-portal relative flex min-h-[100svh] flex-col overflow-hidden bg-graphite"
      aria-label={pageTitle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,168,232,0.14),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-graphite via-transparent to-graphite" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 text-center md:px-12 md:pt-32">
        <p className="text-[11px] font-medium tracking-[0.35em] text-cyan md:text-xs">
          {brand}
        </p>
        <h1 className="mt-3 font-display text-sm font-medium tracking-[0.28em] text-mist/55 md:text-base">
          {pageTitle}
        </h1>
      </div>

      {/* Physical LTR composition so left/right stay stable on fa RTL pages */}
      <div
        dir="ltr"
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col md:flex-row md:items-stretch"
      >
        <div className="order-3 flex flex-1 md:order-1">
          <SidePanel side={left} locale={locale} align="start" />
        </div>

        <div className="relative z-10 order-2 mx-auto flex w-full max-w-md flex-[1.15] items-center justify-center px-4 py-6 md:max-w-none md:px-0 md:py-10">
          <div className="relative aspect-[16/12] w-full max-w-xl md:aspect-[16/11] md:max-w-2xl">
            {(
              [
                ["balanced", POD.balanced],
                ["biodegradable", POD.biodegradable],
                ["industrial-membranes", POD["industrial-membranes"]],
              ] as const
            ).map(([id, src]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={id}
                data-pod={id}
                src={src}
                alt={
                  id === "balanced"
                    ? locale === "fa"
                      ? "کپسول قهوه تک‌مصرف با لایه PVA محلول و فیلتر متخلخل مرکزی"
                      : "Single-use coffee pod with water-soluble PVA wrap and porous central filter"
                    : ""
                }
                aria-hidden={id !== "balanced"}
                className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_48px_rgba(0,168,232,0.22)] transition-opacity duration-500 ${
                  id === "balanced" ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="order-1 flex flex-1 md:order-3">
          <SidePanel side={right} locale={locale} align="end" />
        </div>
      </div>
    </section>
  );
}
