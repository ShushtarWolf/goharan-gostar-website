"use client";

import TransitionLink from "@/components/motion/TransitionLink";
import { asset } from "@/lib/asset";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

gsap.registerPlugin(ScrollTrigger);

type SideId = "biodegradable" | "industrial-membranes";
type TitleMotion = "dissolve" | "halftone";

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
const TEXT_IN = 1.05;
const TEXT_OUT = 0.45;

const DISSOLVE_IDLE = {
  solid: "100%",
  fade: "100%",
  drip: 0,
} as const;

/** Keep letter bodies readable; melt only the bottom tips into filaments. */
const DISSOLVE_ACTIVE = {
  solid: "72%",
  fade: "96%",
  drip: 0.5,
} as const;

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

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Soft adjacent-frame blend: progress 0 = idle, 1 = final product.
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

function DissolveLine({ text }: { text: string }) {
  return (
    <span
      data-dissolve="root"
      className="portal-dissolve"
      style={
        {
          ["--dissolve-solid"]: DISSOLVE_IDLE.solid,
          ["--dissolve-fade"]: DISSOLVE_IDLE.fade,
          ["--dissolve-drip"]: DISSOLVE_IDLE.drip,
        } as CSSProperties
      }
    >
      <span className="portal-dissolve__drip" data-dissolve="drip" aria-hidden="true">
        {text}
      </span>
      <span
        className="portal-dissolve__spray"
        data-dissolve="spray"
        aria-hidden="true"
      />
      <span className="portal-dissolve__face" data-dissolve="face">
        {text}
      </span>
    </span>
  );
}

/**
 * One dissolve unit per whitespace-separated line so محصولات melts too.
 * Each line is nowrap so زیست‌تخریب‌پذیر never orphans a letter.
 */
function DissolveTitle({ text }: { text: string }) {
  const lines = text.trim().split(/\s+/).filter(Boolean);
  return (
    <span
      data-slot="title"
      data-text="dissolve"
      className="portal-dissolve-stack"
      aria-label={text}
    >
      {lines.map((line) => (
        <DissolveLine key={line} text={line} />
      ))}
    </span>
  );
}

function HalftoneTitle({ text }: { text: string }) {
  return (
    <span data-slot="title" data-text="halftone" className="portal-halftone">
      <span className="portal-halftone__depth" aria-hidden="true">
        {text}
      </span>
      <span className="portal-halftone__face">{text}</span>
    </span>
  );
}

function SidePanel({
  side,
  locale,
  align,
  motion,
  active,
  scrubMode,
  onActivate,
  onDeactivate,
}: {
  side: Side;
  locale: Locale;
  align: "start" | "end";
  motion: TitleMotion;
  active: boolean;
  scrubMode: boolean;
  onActivate: (side: SideId) => void;
  onDeactivate: (side: SideId) => void;
}) {
  const rootRef = useRef<HTMLAnchorElement | null>(null);
  const textTween = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);
  const textPrimed = useRef(false);
  const textAlign =
    align === "end"
      ? "text-start items-stretch md:text-end md:items-end"
      : "text-start items-stretch md:text-start md:items-start";
  const edgePad =
    align === "end"
      ? "px-5 md:pl-4 md:pr-6 lg:pr-8 xl:pr-10"
      : "px-5 md:pr-4 md:pl-6 lg:pl-8 xl:pl-10";
  const enter = locale === "fa" ? "ورود به دپارتمان" : "Enter department";

  const handleEnter = useCallback(() => {
    if (scrubMode) return;
    onActivate(side.id);
  }, [onActivate, scrubMode, side.id]);

  const handleLeave = useCallback(
    (event: PointerEvent<HTMLAnchorElement> | FocusEvent<HTMLAnchorElement>) => {
      if (scrubMode) return;
      const next = event.relatedTarget;
      if (next instanceof Node && event.currentTarget.contains(next)) return;
      onDeactivate(side.id);
    },
    [onDeactivate, scrubMode, side.id],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (!textPrimed.current) {
      textPrimed.current = true;
      if (!active) return;
    }

    textTween.current?.kill();
    textTween.current = null;

    if (prefersReducedMotion()) return;

    if (motion === "dissolve") {
      const lines = root.querySelectorAll<HTMLElement>('[data-dissolve="root"]');
      const meta = root.querySelectorAll<HTMLElement>(
        '[data-slot="blurb"], [data-slot="cta"]',
      );
      if (!lines.length) return;

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      if (active) {
        gsap.set(meta, { opacity: 0.55, y: 6 });
        lines.forEach((line, index) => {
          const drip = line.querySelector<HTMLElement>('[data-dissolve="drip"]');
          const spray = line.querySelector<HTMLElement>(
            '[data-dissolve="spray"]',
          );
          gsap.set(line, {
            ["--dissolve-solid"]: DISSOLVE_IDLE.solid,
            ["--dissolve-fade"]: DISSOLVE_IDLE.fade,
            ["--dissolve-drip"]: DISSOLVE_IDLE.drip,
          });
          if (drip) gsap.set(drip, { y: 0 });
          if (spray) gsap.set(spray, { opacity: 0, y: 0 });
          const at = index * 0.05;
          tl.to(
            line,
            {
              ["--dissolve-solid"]: DISSOLVE_ACTIVE.solid,
              ["--dissolve-fade"]: DISSOLVE_ACTIVE.fade,
              ["--dissolve-drip"]: DISSOLVE_ACTIVE.drip,
              duration: TEXT_IN,
            },
            at,
          );
          if (drip) tl.to(drip, { y: 8, duration: TEXT_IN }, at);
          if (spray) {
            tl.to(
              spray,
              { opacity: 0.28, y: 10, duration: TEXT_IN * 0.95 },
              at + 0.08,
            );
          }
        });
        tl.to(meta, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.15);
      } else {
        lines.forEach((line, index) => {
          const drip = line.querySelector<HTMLElement>('[data-dissolve="drip"]');
          const spray = line.querySelector<HTMLElement>(
            '[data-dissolve="spray"]',
          );
          const at = index * 0.03;
          tl.to(
            line,
            {
              ["--dissolve-solid"]: DISSOLVE_IDLE.solid,
              ["--dissolve-fade"]: DISSOLVE_IDLE.fade,
              ["--dissolve-drip"]: DISSOLVE_IDLE.drip,
              duration: TEXT_OUT,
            },
            at,
          );
          if (drip) tl.to(drip, { y: 0, duration: TEXT_OUT }, at);
          if (spray) tl.to(spray, { opacity: 0, y: 0, duration: TEXT_OUT }, at);
        });
        tl.to(meta, { opacity: 1, y: 0, duration: TEXT_OUT }, 0);
      }
      textTween.current = tl;
      return () => {
        textTween.current?.kill();
      };
    }

    const face = root.querySelector<HTMLElement>(".portal-halftone__face");
    const depth = root.querySelector<HTMLElement>(".portal-halftone__depth");
    const meta = root.querySelectorAll<HTMLElement>(
      '[data-slot="blurb"], [data-slot="cta"]',
    );
    if (!face || !depth) return;

    if (active) {
      gsap.set(depth, { x: 0, y: 0, opacity: 0.28 });
      gsap.set(face, { x: 0, y: 0 });
      textTween.current = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(depth, { x: 4, y: 5, opacity: 0.7, duration: TEXT_IN * 0.85 }, 0)
        .to(face, { x: -1, y: -1, duration: TEXT_IN * 0.85 }, 0)
        .fromTo(
          meta,
          { opacity: 0.7, y: 4 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
          0.12,
        );
    } else {
      textTween.current = gsap
        .timeline({ defaults: { ease: "power2.inOut" } })
        .to(depth, { x: 0, y: 0, opacity: 0.22, duration: TEXT_OUT }, 0)
        .to(face, { x: 0, y: 0, duration: TEXT_OUT }, 0);
    }

    return () => {
      textTween.current?.kill();
    };
  }, [active, motion]);

  let titleNode: ReactNode;
  if (motion === "dissolve") {
    titleNode = <DissolveTitle text={side.title} />;
  } else {
    titleNode = <HalftoneTitle text={side.title} />;
  }

  return (
    <TransitionLink
      ref={rootRef}
      href={href(locale, `departments/${side.id}`)}
      locale={locale}
      path={`departments/${side.id}`}
      data-side={side.id}
      data-active={active ? "true" : "false"}
      data-motion={motion}
      dir={locale === "fa" ? "rtl" : "ltr"}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className={`group relative z-20 flex min-h-[22vh] w-full flex-1 flex-col justify-end gap-3 pb-20 pt-8 transition duration-500 md:min-h-0 md:justify-center md:gap-4 md:pb-24 md:pt-0 ${edgePad} ${textAlign}`}
    >
      <span
        className={`w-full max-w-full font-display text-3xl font-semibold leading-[1.15] text-mist sm:text-[2rem] md:text-4xl lg:text-5xl xl:text-[3.25rem] ${
          motion === "dissolve"
            ? "portal-title-dissolve md:max-w-[18ch] lg:max-w-[17ch]"
            : "portal-title-halftone-wrap md:max-w-[13ch] lg:max-w-[12ch]"
        }`}
      >
        {titleNode}
      </span>
      <span
        data-slot="blurb"
        className="w-full max-w-full text-sm leading-relaxed text-mist/70 transition duration-500 md:max-w-[22ch] md:text-base"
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
 * Departments portal: dual doors + catalog morph ladders.
 * Desktop: hover. Mobile: scroll-scrub between bio ↔ membranes.
 */
export default function DepartmentsPortal({
  locale,
  pageTitle,
  biodegradable,
  membranes,
}: Props) {
  const left = membranes;
  const right = biodegradable;
  const [activeSide, setActiveSide] = useState<SideId | null>(null);
  const [scrubMode, setScrubMode] = useState(false);

  const rootRef = useRef<HTMLElement | null>(null);
  const idleRef = useRef<HTMLImageElement | null>(null);
  const bioRefs = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: STEP_COUNT }, () => null),
  );
  const memRefs = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: STEP_COUNT }, () => null),
  );
  const activeSideRef = useRef<SideId | null>(null);
  const bioProgress = useRef({ value: 0 });
  const memProgress = useRef({ value: 0 });
  const bioTween = useRef<gsap.core.Tween | null>(null);
  const memTween = useRef<gsap.core.Tween | null>(null);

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
    (side: SideId, opts?: { immediate?: boolean; progress?: number }) => {
      const immediate = opts?.immediate ?? false;
      const progress = opts?.progress;
      activeSideRef.current = side;
      setActiveSide(side);
      resetOtherLadder(side);

      const reduced = prefersReducedMotion();
      if (side === "biodegradable") {
        stopSide("biodegradable");
        if (immediate || reduced) {
          const value = progress ?? 1;
          bioProgress.current.value = value;
          paintBio(value);
          return;
        }
        paintBio(bioProgress.current.value);
        bioTween.current = gsap.to(bioProgress.current, {
          value: progress ?? 1,
          duration: MORPH_DURATION,
          ease: "power2.inOut",
          overwrite: true,
          onUpdate: () => paintBio(bioProgress.current.value),
        });
      } else {
        stopSide("industrial-membranes");
        if (immediate || reduced) {
          const value = progress ?? 1;
          memProgress.current.value = value;
          paintMem(value);
          return;
        }
        paintMem(memProgress.current.value);
        memTween.current = gsap.to(memProgress.current, {
          value: progress ?? 1,
          duration: MORPH_DURATION,
          ease: "power2.inOut",
          overwrite: true,
          onUpdate: () => paintMem(memProgress.current.value),
        });
      }
    },
    [paintBio, paintMem, resetOtherLadder, stopSide],
  );

  const deactivate = useCallback(
    (side: SideId) => {
      if (activeSideRef.current !== side) return;
      activeSideRef.current = null;
      setActiveSide(null);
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
    [paintBio, paintMem, stopSide],
  );

  useEffect(() => {
    clearLadder(idleRef.current, bioRefs.current, true);
    clearLadder(null, memRefs.current, false);
    return () => {
      bioTween.current?.kill();
      memTween.current?.kill();
    };
  }, []);

  // Keep scrub callbacks stable so ScrollTrigger is not torn down every render
  const scrubApi = useRef({
    paintBio,
    paintMem,
    stopSide,
    setActiveSide,
  });
  scrubApi.current = { paintBio, paintMem, stopSide, setActiveSide };

  // Mobile: scroll-scrub idle → bio → membranes
  useEffect(() => {
    const section = rootRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(max-width: 767px)", () => {
      setScrubMode(true);

      const applyScrub = (p: number) => {
        const api = scrubApi.current;
        // 0–12%: idle
        if (p < 0.12) {
          if (activeSideRef.current) {
            const prev = activeSideRef.current;
            activeSideRef.current = null;
            api.setActiveSide(null);
            api.stopSide(prev);
            bioProgress.current.value = 0;
            memProgress.current.value = 0;
            clearLadder(idleRef.current, bioRefs.current, true);
            clearLadder(null, memRefs.current, false);
          }
          return;
        }
        // 12–50%: biodegradable morph
        if (p < 0.5) {
          const bioP = Math.min(1, Math.max(0, (p - 0.12) / 0.34));
          if (activeSideRef.current !== "biodegradable") {
            activeSideRef.current = "biodegradable";
            api.setActiveSide("biodegradable");
            api.stopSide("industrial-membranes");
            memProgress.current.value = 0;
            clearLadder(null, memRefs.current, false);
          }
          bioProgress.current.value = bioP;
          api.paintBio(bioP);
          return;
        }
        // 50–100%: industrial membranes morph
        const memP = Math.min(1, Math.max(0, (p - 0.5) / 0.42));
        if (activeSideRef.current !== "industrial-membranes") {
          activeSideRef.current = "industrial-membranes";
          api.setActiveSide("industrial-membranes");
          api.stopSide("biodegradable");
          bioProgress.current.value = 0;
          clearLadder(null, bioRefs.current, false);
        }
        memProgress.current.value = memP;
        api.paintMem(memP);
      };

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyScrub(self.progress),
        onRefresh: (self) => applyScrub(self.progress),
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        st.kill();
        setScrubMode(false);
      };
    });

    return () => {
      mm.revert();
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
      className="departments-portal relative flex min-h-[100svh] flex-col overflow-x-clip bg-graphite max-md:min-h-[240svh]"
      aria-label={pageTitle}
      data-scrub={scrubMode ? "true" : "false"}
    >
      <div className="departments-portal__stage relative z-10 flex min-h-[100svh] w-full flex-col max-md:sticky max-md:top-0 max-md:h-[100svh] max-md:overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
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

        <div className="relative z-10 flex min-h-[100svh] w-full flex-col max-md:h-full max-md:min-h-0">
          <h1 className="sr-only">{pageTitle}</h1>

          <div
            dir="ltr"
            className="relative flex w-full flex-1 flex-col pt-24 md:flex-row md:items-stretch md:pt-16 max-md:pt-20"
          >
            <div className="order-3 flex w-full flex-1 md:order-1 md:max-w-[28%] md:flex-none lg:max-w-[26%] max-md:justify-end">
              <SidePanel
                side={left}
                locale={locale}
                align="start"
                motion="halftone"
                active={activeSide === left.id}
                scrubMode={scrubMode}
                onActivate={activate}
                onDeactivate={deactivate}
              />
            </div>

            <div
              className="pointer-events-none order-2 min-h-[34vh] flex-[0.2] md:min-h-0 md:flex-1 max-md:min-h-[28vh]"
              aria-hidden
            />

            <div className="order-1 flex w-full flex-1 md:order-3 md:max-w-[28%] md:flex-none lg:max-w-[26%]">
              <SidePanel
                side={right}
                locale={locale}
                align="end"
                motion="dissolve"
                active={activeSide === right.id}
                scrubMode={scrubMode}
                onActivate={activate}
                onDeactivate={deactivate}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
