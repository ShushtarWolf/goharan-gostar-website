"use client";

import TransitionLink from "@/components/motion/TransitionLink";
import { asset } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

type SideId = "biodegradable" | "industrial-membranes";

type Side = {
  id: SideId;
  title: string;
  blurb: string;
};

type Props = {
  locale: Locale;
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
  const enter = locale === "fa" ? "ورود به دپارتمان" : "Enter department";

  return (
    <TransitionLink
      href={href(locale, `departments/${side.id}`)}
      locale={locale}
      path={`departments/${side.id}`}
      data-side={side.id}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`group relative z-20 flex min-h-[22vh] w-full flex-1 flex-col justify-end gap-3 px-6 pb-16 pt-10 transition duration-500 md:min-h-0 md:justify-center md:gap-4 md:px-10 md:pb-24 md:pt-0 lg:px-14 ${textAlign}`}
    >
      <span
        data-slot="title"
        className="max-w-[11ch] font-display text-3xl font-semibold leading-[1.12] text-mist transition duration-500 md:text-4xl lg:text-5xl xl:text-[3.25rem]"
      >
        {side.title}
      </span>
      <span
        data-slot="blurb"
        className="max-w-[22ch] text-sm leading-relaxed text-mist/70 transition duration-500 md:text-base"
      >
        {side.blurb}
      </span>
      <span
        data-slot="cta"
        className="mt-1 text-sm font-medium text-cyan transition duration-500 md:text-base"
      >
        {enter}
      </span>
    </TransitionLink>
  );
}

/**
 * Departments portal: full-bleed dual-path entry around a coffee capsule.
 * Equal-weight idle sides; hover accents one path and shifts capsule lighting.
 */
export default function DepartmentsPortal({
  locale,
  pageTitle,
  biodegradable,
  membranes,
}: Props) {
  const left = membranes;
  const right = biodegradable;

  return (
    <section
      className="departments-portal relative flex min-h-[100svh] flex-col overflow-hidden bg-graphite"
      aria-label={pageTitle}
    >
      {/* Full-bleed coffee capsule plane */}
      <div className="pointer-events-none absolute inset-0">
        {(
          [
            ["balanced", POD.balanced, true],
            ["biodegradable", POD.biodegradable, false],
            ["industrial-membranes", POD["industrial-membranes"], false],
          ] as const
        ).map(([id, src, isDefault]) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={id}
            data-pod={id}
            src={src}
            alt={
              isDefault
                ? locale === "fa"
                  ? "کپسول قهوه تک‌مصرف با لایه PVA محلول و فیلتر متخلخل"
                  : "Single-use coffee capsule with soluble PVA wrap and porous filter"
                : ""
            }
            aria-hidden={!isDefault}
            className={`absolute inset-0 h-full w-full object-contain object-center transition-[opacity,transform] duration-700 ease-out md:object-cover ${
              isDefault ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Atmosphere + text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(0,168,232,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-graphite/70 via-transparent to-graphite/85" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-graphite/90 via-graphite/45 to-transparent md:w-[42%]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[48%] bg-gradient-to-l from-graphite/90 via-graphite/45 to-transparent md:w-[42%]" />

      <div className="relative z-10 flex min-h-[100svh] w-full flex-col">
        <h1 className="sr-only">{pageTitle}</h1>

        {/* Physical LTR so left/right stay stable on fa RTL pages */}
        <div
          dir="ltr"
          className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col pt-24 md:flex-row md:items-stretch md:pt-16"
        >
          <div className="order-3 flex flex-1 md:order-1">
            <SidePanel side={left} locale={locale} align="start" />
          </div>

          <div
            className="pointer-events-none order-2 hidden flex-[0.45] md:block"
            aria-hidden
          />

          <div className="order-1 flex flex-1 md:order-3">
            <SidePanel side={right} locale={locale} align="end" />
          </div>
        </div>
      </div>
    </section>
  );
}
