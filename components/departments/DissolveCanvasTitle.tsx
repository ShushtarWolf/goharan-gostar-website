"use client";

/**
 * Canvas bitmap dissolve for Persian bio titles.
 * Rasterizes each full line once (joining intact) and melts the pixels —
 * never splits into grapheme spans, never masks the live DOM face.
 */

import gsap from "gsap";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";

const TEXT_IN = 1.15;
const TEXT_OUT = 0.45;
const MIST = "#e8eef5";
const CYAN = "#00a8e8";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hash01(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function waitForFonts(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return document.fonts.ready.then(() => undefined);
}

function DissolveLine({
  text,
  active,
  rtl,
}: {
  text: string;
  active: boolean;
  rtl: boolean;
}) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const faceRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceRef = useRef<HTMLCanvasElement | null>(null);
  const cyanSourceRef = useRef<HTMLCanvasElement | null>(null);
  const progress = useRef({ value: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef(0);
  const primedRef = useRef(false);
  const layoutKeyRef = useRef("");

  const paintText = (
    target: HTMLCanvasElement,
    font: string,
    fill: string,
    cssW: number,
    cssH: number,
    dpr: number,
    baselineY: number,
  ) => {
    const ctx = target.getContext("2d");
    if (!ctx) return;
    target.width = Math.max(1, Math.round(cssW * dpr));
    target.height = Math.max(1, Math.round(cssH * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.font = font;
    ctx.fillStyle = fill;
    ctx.textBaseline = "alphabetic";
    ctx.direction = rtl ? "rtl" : "ltr";
    if (rtl) {
      ctx.textAlign = "right";
      ctx.fillText(text, cssW - 1, baselineY);
    } else {
      ctx.textAlign = "left";
      ctx.fillText(text, 0, baselineY);
    }
  };

  const rasterize = () => {
    const face = faceRef.current;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!face || !canvas || !wrap) return false;

    const cs = getComputedStyle(face);
    const font = cs.font;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = Math.ceil(face.offsetWidth);
    const cssH = Math.ceil(face.offsetHeight);
    if (cssW < 2 || cssH < 2) return false;

    const dripExtra = Math.ceil(cssH * 1.15);
    const key = `${text}|${font}|${cssW}x${cssH}|${dpr}|${rtl}`;
    if (key === layoutKeyRef.current && sourceRef.current && cyanSourceRef.current) {
      return true;
    }
    layoutKeyRef.current = key;

    const probe = document.createElement("canvas").getContext("2d");
    if (!probe) return false;
    probe.font = font;
    const metrics = probe.measureText(text);
    const ascent =
      metrics.actualBoundingBoxAscent ||
      Number.parseFloat(cs.fontSize) * 0.8;
    const baselineY = Math.min(cssH - 1, Math.max(ascent + 1, ascent));

    const mist = document.createElement("canvas");
    const cyan = document.createElement("canvas");
    paintText(mist, font, MIST, cssW, cssH, dpr, baselineY);
    paintText(cyan, font, CYAN, cssW, cssH, dpr, baselineY);
    sourceRef.current = mist;
    cyanSourceRef.current = cyan;

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round((cssH + dripExtra) * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH + dripExtra}px`;
    // Keep idle tight; drip room is applied only while melting.
    if (progress.current.value <= 0.001) {
      wrap.style.setProperty("--dissolve-drip", "0px");
    }
    return true;
  };

  const paint = () => {
    const canvas = canvasRef.current;
    const source = sourceRef.current;
    const cyanSource = cyanSourceRef.current;
    if (!canvas || !source || !cyanSource) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const p = progress.current.value;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const sw = source.width;
    const sh = source.height;
    const col = Math.max(1, Math.round(2.25 * dpr));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (p <= 0.001) {
      ctx.drawImage(source, 0, 0);
      return;
    }

    // Column melt: solid glyph tops → vertical streaks → spray
    for (let x = 0; x < sw; x += col) {
      const n = hash01(x * 0.37 + 11);
      const n2 = hash01(x * 0.91 + 3.3);
      const start = n * 0.22;
      const lp = Math.max(0, Math.min(1, (p - start) / (1 - start * 0.85)));
      if (lp <= 0) {
        ctx.drawImage(source, x, 0, col, sh, x, 0, col, sh);
        continue;
      }

      const solidFrac = Math.max(0.28, 1 - lp * 0.72);
      const solidH = Math.max(1, Math.floor(sh * solidFrac));
      const sliceW = Math.min(col, sw - x);

      // Intact top of the glyph (mist)
      ctx.globalAlpha = 1;
      ctx.drawImage(source, x, 0, sliceW, solidH, x, 0, sliceW, solidH);

      // Vertical filament drips from the melt edge
      const dripBudget = Math.floor(sh * (0.2 + lp * 1.05) * (0.55 + n2 * 0.9));
      const strands = 6 + Math.floor(n * 10);
      for (let s = 0; s < strands; s++) {
        const t = s / strands;
        const srcY = Math.min(
          sh - 2,
          solidH + Math.floor(t * (sh - solidH) * 0.45),
        );
        const srcH = Math.max(1, Math.round(dpr));
        const dy = solidH + Math.floor(t * dripBudget);
        const stretch = 1 + lp * (0.8 + n * 1.4);
        const alpha = (1 - t) * (0.95 - lp * 0.25) * (0.55 + n2 * 0.45);
        if (alpha <= 0.02) continue;

        const useCyan = t > 0.28 && lp > 0.18;
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          useCyan ? cyanSource : source,
          x,
          srcY,
          sliceW,
          srcH,
          x,
          dy,
          sliceW,
          Math.max(1, Math.round(srcH * stretch)),
        );
      }
      ctx.globalAlpha = 1;

      // Spawn sparse particles near melt edge
      if (lp > 0.15 && lp < 0.95 && Math.random() < 0.08 + lp * 0.12) {
        particlesRef.current.push({
          x: x + sliceW * 0.5,
          y: solidH + hash01(x + p * 40) * 6 * dpr,
          vx: (hash01(x + 9) - 0.5) * 0.35 * dpr,
          vy: (0.4 + hash01(x + 2) * 1.1) * dpr,
          life: 0,
          maxLife: 18 + hash01(x + 5) * 28,
          size: (0.6 + hash01(x + 7) * 1.4) * dpr,
        });
      }
    }

    // Particle spray
    const next: Particle[] = [];
    for (const particle of particlesRef.current) {
      particle.life += 1;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.04 * dpr;
      const age = particle.life / particle.maxLife;
      if (age >= 1) continue;
      const alpha = (1 - age) * 0.85 * Math.min(1, p * 1.4);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = age > 0.35 ? CYAN : MIST;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      next.push(particle);
    }
    particlesRef.current = next.slice(-180);
    ctx.globalAlpha = 1;
  };

  const stopLoop = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  };

  const startLoop = () => {
    stopLoop();
    const tick = () => {
      paint();
      const running =
        Boolean(tweenRef.current?.isActive()) ||
        progress.current.value > 0.001 ||
        particlesRef.current.length > 0;
      if (running) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const setVisualMode = (melting: boolean) => {
    const face = faceRef.current;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!face || !canvas) return;
    if (melting) {
      face.style.opacity = "0";
      canvas.style.opacity = "1";
      if (wrap && sourceRef.current) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const cssH = sourceRef.current.height / dpr;
        wrap.style.setProperty("--dissolve-drip", `${Math.ceil(cssH * 1.15)}px`);
      }
    } else {
      face.style.opacity = "1";
      canvas.style.opacity = "0";
      wrap?.style.setProperty("--dissolve-drip", "0px");
    }
  };

  useLayoutEffect(() => {
    let cancelled = false;
    waitForFonts().then(() => {
      if (cancelled) return;
      rasterize();
      if (progress.current.value > 0) paint();
    });

    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") {
      return () => {
        cancelled = true;
      };
    }
    const ro = new ResizeObserver(() => {
      const wasMelting = progress.current.value > 0.01;
      layoutKeyRef.current = "";
      if (rasterize() && wasMelting) paint();
    });
    ro.observe(wrap);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
    // text/rtl identity only — layout observer handles size
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, rtl]);

  useEffect(() => {
    const face = faceRef.current;
    if (!face) return;

    if (!primedRef.current) {
      primedRef.current = true;
      if (!active) {
        setVisualMode(false);
        return;
      }
    }

    tweenRef.current?.kill();
    tweenRef.current = null;

    if (prefersReducedMotion()) {
      stopLoop();
      particlesRef.current = [];
      progress.current.value = 0;
      setVisualMode(false);
      face.style.color = active ? CYAN : "";
      return () => {
        face.style.color = "";
      };
    }

    face.style.color = "";
    rasterize();

    if (active) {
      setVisualMode(true);
      particlesRef.current = [];
      tweenRef.current = gsap.to(progress.current, {
        value: 0.88,
        duration: TEXT_IN,
        ease: "power2.out",
        onUpdate: () => {
          if (!rafRef.current) startLoop();
        },
        onComplete: () => {
          if (!rafRef.current) startLoop();
        },
      });
      startLoop();
    } else {
      tweenRef.current = gsap.to(progress.current, {
        value: 0,
        duration: TEXT_OUT,
        ease: "power2.inOut",
        onUpdate: () => {
          if (!rafRef.current) startLoop();
        },
        onComplete: () => {
          particlesRef.current = [];
          paint();
          setVisualMode(false);
          stopLoop();
        },
      });
      startLoop();
    }

    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
      stopLoop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, text]);

  return (
    <span
      ref={wrapRef}
      data-dissolve="root"
      className="portal-dissolve"
      style={{ ["--dissolve-drip"]: "0px" } as CSSProperties}
    >
      <canvas
        ref={canvasRef}
        className="portal-dissolve__canvas"
        data-dissolve="canvas"
        aria-hidden="true"
      />
      <span
        ref={faceRef}
        className="portal-dissolve__face"
        data-dissolve="face"
      >
        {text}
      </span>
    </span>
  );
}

export default function DissolveCanvasTitle({
  text,
  active,
  rtl,
}: {
  text: string;
  active: boolean;
  rtl: boolean;
}) {
  const lines = text.trim().split(/\s+/).filter(Boolean);
  return (
    <span
      data-slot="title"
      data-text="dissolve"
      className="portal-dissolve-stack"
      aria-label={text}
    >
      {lines.map((line) => (
        <DissolveLine key={line} text={line} active={active} rtl={rtl} />
      ))}
    </span>
  );
}
