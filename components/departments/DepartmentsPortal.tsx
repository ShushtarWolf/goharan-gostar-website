"use client";

import TransitionLink from "@/components/motion/TransitionLink";
import { asset } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import gsap from "gsap";
import {
  useCallback,
  useEffect,
  useRef,
  type FocusEvent,
  type PointerEvent,
} from "react";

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

const STEP_COUNT = 7;
const STEPS = [1, 2, 3, 4, 5, 6, 7] as const;
const MORPH_DURATION = 2.6;
const RETURN_DURATION = 1.1;

/** Idle + dual 7-step ladders (catalog products, homepage cinematic style). */
const POD_FRAMES = [
  {
    id: "idle",
    src: asset("/departments/portal-morph/00-idle.jpg"),
    isDefault: true,
  },
  ...STEPS.map((step) => ({
    id: `bio-${step}`,
    src: asset(
      `/departments/portal-morph/bio-${String(step).padStart(2, "0")}.jpg`,
    ),
    isDefault: false,
  })),
  ...STEPS.map((step) => ({
    id: `mem-${step}`,
    src: asset(
      `/departments/portal-morph/mem-${String(step).padStart(2, "0")}.jpg`,
    ),
    isDefault: false,
  })),
] as const;

/**
 * Soft adjacent-frame blend: progress 0 = idle, 1 = final product.
 * Neighboring frames overlap so the morph reads continuous.
 */
function paintLadder(
  progress: number,
  idle: HTMLImageElement | null,
  steps: Array<HTMLImageElement | null>,
) {
  const n = steps.length;
  if (!n) return;
  const pos = Math.min(1, Math.max(0, progress)) * n;
  if (idle) {
    idle.style.opacity = pos <= 1 ? String(1 - pos) : "0";
  }
  for (let i = 0; i < n; i++) {
    const img = steps[i];
    if (!img) continue;
    const center = i + 1;
    let opacity = 0;
    if (i === n - 1) {
      opacity = pos >= center ? 1 : Math.max(0, pos - (center - 1));
    } else if (pos > center - 1 && pos < center + 1) {
      opacity = pos <= center ? pos - (center - 1) : 1 - (pos - center);
    }
    img.style.opacity = String(opacity);
  }
}

function clearLadder(
  idle: HTMLImageElement | null,
  steps: Array<HTMLImageElement | null>,
  showIdle: boolean,
) {
  if (idle) idle.style.opacity = showIdle ? "1" : "0";
  for (const img of steps) {
    if (img) img.style.opacity = "0";
  }
}

function SidePanel({
  side,
  locale,
  align,
  onActivate,
  onDeactivate,
}: {
  side: Side;
  locale: Locale;
  align: "start" | "end";
  onActivate: (side: SideId) => void;
  onDeactivate: (side: SideId) => void;
}) {
  const textAlign =
    align === "end" ? "text-end items-end" : "text-start items-start";
  const edgePad =
    align === "end"
      ? "pl-3 pr-4 md:pl-4 md:pr-6 lg:pr-8 xl:pr-10"
      : "pr-3 pl-4 md:pr-4 md:pl-6 lg:pl-8 xl:pl-10";
  const enter = locale === "fa" ? "ورود به دپارتمان" : "Enter department";

  const handleEnter = useCallback(() => {
    onActivate(side.id);
  }, [onActivate, side.id]);

  const handleLeave = useCallback(
    (event: PointerEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) => {
      const next = event.relatedTarget;
      if (next instanceof Node && event.currentTarget.contains(next)) return;
      onDeactivate(side.id);
    },
    [onDeactivate, side.id],
  );

  return (
    <TransitionLink
      href={href(locale, `departments/${side.id}`)}
      locale={locale}
      path={`departments/${side.id}`}
      data-side={side.id}
      dir={locale === "fa" ? "rtl" : "ltr"}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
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
 * GSAP scrubs idle → product with soft adjacent-frame blends.
 */
export default function DepartmentsPortal({
  locale,
  pageTitle,
  biodegradable,
  membranes,
}: Props) {
  const left = membranes;
  const right = biodegradable;

  const rootRef = useRef<HTMLElement | null>(null);
  const idleRef = useRef<HTMLImageElement | null>(null);
  const bioRefs = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: STEP_COUNT }, () => null),
  );
  const memRefs = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: STEP_COUNT }, () => null),
  );
  const activeSide = useRef<SideId | null>(null);
  const bioProgress = useRef({ value: 0 });
  const memProgress = useRef({ value: 0 });
  const bioTween = useRef<gsap.core.Tween | null>(null);
  const memTween = useRef<gsap.core.Tween | null>(null);

  const prefersReducedMotion = useCallback(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const paintBio = useCallback((value: number) => {
    paintLadder(value, idleRef.current, bioRefs.current);
  }, []);

  const paintMem = useCallback((value: number) => {
    paintLadder(value, idleRef.current, memRefs.current);
  }, []);

  const stopSide = useCallback((side: SideId) => {
    if (side === "biodegradable") {
      bioTween.current?.kill();
      bioTween.current = null;
    } else {
      memTween.current?.kill();
      memTween.current = null;
    }
  }, []);

  const resetOtherLadder = useCallback(
    (keep: SideId) => {
      if (keep === "biodegradable") {
        stopSide("industrial-membranes");
        memProgress.current.value = 0;
        clearLadder(null, memRefs.current, false);
      } else {
        stopSide("biodegradable");
        bioProgress.current.value = 0;
        clearLadder(null, bioRefs.current, false);
      }
    },
    [stopSide],
  );

  const activate = useCallback(
    (side: SideId) => {
      activeSide.current = side;
      resetOtherLadder(side);

      const reduced = prefersReducedMotion();
      if (side === "biodegradable") {
        stopSide("biodegradable");
        if (reduced) {
          bioProgress.current.value = 1;
          paintBio(1);
          return;
        }
        paintBio(bioProgress.current.value);
        bioTween.current = gsap.to(bioProgress.current, {
          value: 1,
          duration: MORPH_DURATION,
          ease: "power2.inOut",
          overwrite: true,
          onUpdate: () => paintBio(bioProgress.current.value),
        });
      } else {
        stopSide("industrial-membranes");
        if (reduced) {
          memProgress.current.value = 1;
          paintMem(1);
          return;
        }
        paintMem(memProgress.current.value);
        memTween.current = gsap.to(memProgress.current, {
          value: 1,
          duration: MORPH_DURATION,
          ease: "power2.inOut",
          overwrite: true,
          onUpdate: () => paintMem(memProgress.current.value),
        });
      }
    },
    [
      paintBio,
      paintMem,
      prefersReducedMotion,
      resetOtherLadder,
      stopSide,
    ],
  );

  const deactivate = useCallback(
    (side: SideId) => {
      if (activeSide.current !== side) return;
      activeSide.current = null;
      stopSide(side);

      const reduced = prefersReducedMotion();
      if (side === "biodegradable") {
        if (reduced) {
          bioProgress.current.value = 0;
          clearLadder(idleRef.current, bioRefs.current, true);
          return;
        }
        bioTween.current = gsap.to(bioProgress.current, {
          value: 0,
          duration: RETURN_DURATION,
          ease: "power2.inOut",
          onUpdate: () => paintBio(bioProgress.current.value),
          onComplete: () => {
            clearLadder(idleRef.current, bioRefs.current, true);
          },
        });
      } else {
        if (reduced) {
          memProgress.current.value = 0;
          clearLadder(idleRef.current, memRefs.current, true);
          return;
        }
        memTween.current = gsap.to(memProgress.current, {
          value: 0,
          duration: RETURN_DURATION,
          ease: "power2.inOut",
          onUpdate: () => paintMem(memProgress.current.value),
          onComplete: () => {
            clearLadder(idleRef.current, memRefs.current, true);
          },
        });
      }
    },
    [paintBio, paintMem, prefersReducedMotion, stopSide],
  );

  useEffect(() => {
    clearLadder(idleRef.current, bioRefs.current, true);
    clearLadder(null, memRefs.current, false);
    return () => {
      bioTween.current?.kill();
      memTween.current?.kill();
    };
  }, []);

  const bindFrame = (id: string, node: HTMLImageElement | null) => {
    if (id === "idle") {
      idleRef.current = node;
      return;
    }
    if (id.startsWith("bio-")) {
      const index = Number(id.slice(4)) - 1;
      if (index >= 0 && index < STEP_COUNT) bioRefs.current[index] = node;
      return;
    }
    if (id.startsWith("mem-")) {
      const index = Number(id.slice(4)) - 1;
      if (index >= 0 && index < STEP_COUNT) memRefs.current[index] = node;
    }
  };

  return (
    <section
      ref={rootRef}
      className="departments-portal relative flex min-h-[100svh] flex-col overflow-hidden bg-graphite"
      aria-label={pageTitle}
    >
      <div className="pointer-events-none absolute inset-0">
        {POD_FRAMES.map(({ id, src, isDefault }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={id}
            ref={(node) => bindFrame(id, node)}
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
            className="absolute inset-0 h-full w-full object-contain object-center md:object-cover md:object-[center_45%]"
            style={{ opacity: isDefault ? 1 : 0 }}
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
            <SidePanel
              side={left}
              locale={locale}
              align="start"
              onActivate={activate}
              onDeactivate={deactivate}
            />
          </div>

          <div
            className="pointer-events-none order-2 min-h-[34vh] flex-[0.2] md:min-h-0 md:flex-1"
            aria-hidden
          />

          <div className="order-1 flex w-full flex-1 md:order-3 md:max-w-[28%] md:flex-none lg:max-w-[26%]">
            <SidePanel
              side={right}
              locale={locale}
              align="end"
              onActivate={activate}
              onDeactivate={deactivate}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
