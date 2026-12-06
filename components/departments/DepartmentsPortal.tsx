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

const BIO_STEPS = [1, 2, 3, 4, 5, 6, 7] as const;
const MEM_STEPS = [1, 2, 3, 4, 5, 6, 7] as const;

/** Idle + dual 7-step ladders (catalog products, homepage cinematic style). */
const POD_FRAMES = [
  {
    id: "idle",
    src: asset("/departments/portal-morph/00-idle.jpg"),
    isDefault: true,
  },
  ...BIO_STEPS.map((step) => ({
    id: `bio-${step}`,
    src: asset(
      `/departments/portal-morph/bio-${String(step).padStart(2, "0")}.jpg`,
    ),
    isDefault: false,
  })),
  ...MEM_STEPS.map((step) => ({
    id: `mem-${step}`,
    src: asset(
      `/departments/portal-morph/mem-${String(step).padStart(2, "0")}.jpg`,
    ),
    isDefault: false,
  })),
] as const;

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
  const edgePad =
    align === "end"
      ? "pl-3 pr-4 md:pl-4 md:pr-6 lg:pr-8 xl:pr-10"
      : "pr-3 pl-4 md:pr-4 md:pl-6 lg:pl-8 xl:pl-10";
  const enter = locale === "fa" ? "ورود به دپارتمان" : "Enter department";

  return (
    <TransitionLink
      href={href(locale, `departments/${side.id}`)}
      locale={locale}
      path={`departments/${side.id}`}
      data-side={side.id}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`group relative z-20 flex min-h-[22vh] w-full flex-1 flex-col justify-end gap-3 pb-20 pt-8 transition duration-500 md:min-h-0 md:justify-center md:gap-4 md:pb-24 md:pt-0 ${edgePad} ${textAlign}`}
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
 * Departments portal: dual doors around catalog-product morph ladders.
 * Hover runs idle → step ladder for biodegradable or membranes.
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
      <div className="pointer-events-none absolute inset-0">
        {POD_FRAMES.map(({ id, src, isDefault }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={id}
            data-pod={id}
            src={src}
            alt={
              isDefault
                ? locale === "fa"
                  ? "فیلم پلاستیکی که به محصولات زیست‌تخریب‌پذیر یا فیلتر غشایی بدل می‌شود"
                  : "Plastic film that morphs into biodegradable or membrane products"
                : ""
            }
            aria-hidden={!isDefault}
            className={`absolute inset-0 h-full w-full object-contain object-center md:object-cover md:object-[center_45%] ${
              isDefault ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(0,168,232,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-graphite/70 via-transparent to-graphite/90" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-graphite/92 via-graphite/50 to-transparent md:w-[38%]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[52%] bg-gradient-to-l from-graphite/92 via-graphite/50 to-transparent md:w-[38%]" />

      <div className="relative z-10 flex min-h-[100svh] w-full flex-col">
        <h1 className="sr-only">{pageTitle}</h1>

        <div
          dir="ltr"
          className="relative flex w-full flex-1 flex-col pt-24 md:flex-row md:items-stretch md:pt-16"
        >
          <div className="order-3 flex w-full flex-1 md:order-1 md:max-w-[28%] md:flex-none lg:max-w-[26%]">
            <SidePanel side={left} locale={locale} align="start" />
          </div>

          {/* Mobile: breathing band so the product stays readable between doors */}
          <div
            className="pointer-events-none order-2 min-h-[34vh] flex-[0.2] md:min-h-0 md:flex-1"
            aria-hidden
          />

          <div className="order-1 flex w-full flex-1 md:order-3 md:max-w-[28%] md:flex-none lg:max-w-[26%]">
            <SidePanel side={right} locale={locale} align="end" />
          </div>
        </div>
      </div>
    </section>
  );
}
