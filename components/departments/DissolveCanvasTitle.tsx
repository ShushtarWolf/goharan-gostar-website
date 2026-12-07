"use client";

/**
 * Canvas bitmap dissolve for Persian bio titles.
 * Rasterizes each full line once (joining intact) and melts the pixels —
 * never splits into grapheme spans, never masks the live DOM face.
 *
 * Look: MOMENTUM vertical dissolve — solid glyph tops, continuous ink
 * filaments dripping down, soft elongated droplet spray.
 */

import gsap from "gsap";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";

const TEXT_IN = 1.45;
const TEXT_OUT = 0.5;
const HOLD = 0.72;
const MIST = "#e8eef5";
const CYAN = "#00a8e8";
const CYAN_SOFT = "rgba(0, 168, 232, 0.85)";
const MIST_SOFT = "rgba(232, 238, 245, 0.9)";

type Droplet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  w: number;
  h: number;
  cyan: boolean;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hash01(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Smoothstep ease for gravity-like drip growth. */
function easeInCubic(t: number) {
  return t * t * t;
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
  const dripLayerRef = useRef<HTMLCanvasElement | null>(null);
  /** Per-column bottom ink row (device px), -1 = empty */
  const inkBottomRef = useRef<Int16Array | null>(null);
  const progress = useRef({ value: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const dropletsRef = useRef<Droplet[]>([]);
  const rafRef = useRef(0);
  const primedRef = useRef(false);
  const layoutKeyRef = useRef("");
  const frameRef = useRef(0);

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

    // Extra room for long ink drips below the baseline
    const dripExtra = Math.ceil(cssH * 1.75);
    const key = `${text}|${font}|${cssW}x${cssH}|${dpr}|${rtl}`;
    if (
      key === layoutKeyRef.current &&
      sourceRef.current &&
      cyanSourceRef.current &&
      dripLayerRef.current
    ) {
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

    // Map which x columns actually hold glyph ink (skip empty → no barcode)
    const sctx = mist.getContext("2d", { willReadFrequently: true });
    if (sctx) {
      const data = sctx.getImageData(0, 0, mist.width, mist.height).data;
      const bottoms = new Int16Array(mist.width);
      for (let x = 0; x < mist.width; x++) {
        let bottom = -1;
        for (let y = mist.height - 1; y >= 0; y--) {
          if (data[(y * mist.width + x) * 4 + 3] > 24) {
            bottom = y;
            break;
          }
        }
        bottoms[x] = bottom;
      }
      inkBottomRef.current = bottoms;
    } else {
      inkBottomRef.current = null;
    }

    const drip = document.createElement("canvas");
    drip.width = Math.round(cssW * dpr);
    drip.height = Math.round((cssH + dripExtra) * dpr);
    dripLayerRef.current = drip;

    canvas.width = drip.width;
    canvas.height = drip.height;
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH + dripExtra}px`;
    if (progress.current.value <= 0.001) {
      wrap.style.setProperty("--dissolve-drip", "0px");
    }
    return true;
  };

  const paint = () => {
    const canvas = canvasRef.current;
    const source = sourceRef.current;
    const dripLayer = dripLayerRef.current;
    const inkBottom = inkBottomRef.current;
    if (!canvas || !source || !cyanSourceRef.current || !dripLayer) return;
    const ctx = canvas.getContext("2d");
    const dctx = dripLayer.getContext("2d");
    if (!ctx || !dctx) return;

    const p = progress.current.value;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const sw = source.width;
    const sh = source.height;
    frameRef.current += 1;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dctx.setTransform(1, 0, 0, 1, 0, 0);
    dctx.clearRect(0, 0, dripLayer.width, dripLayer.height);

    if (p <= 0.001) {
      ctx.drawImage(source, 0, 0);
      return;
    }

    const melt = easeInCubic(Math.min(1, p / HOLD));
    // Living drip motion while held
    const breathe = 0.5 + 0.5 * Math.sin(frameRef.current * 0.045);

    // Draw glyph in vertical strips so dripping columns can lose their bottoms
    const drawStep = Math.max(1, Math.round(dpr));
    const erodeFrom = sh * (0.48 - melt * 0.08);

    for (let x = 0; x < sw; x += drawStep) {
      const bottom = inkBottom ? inkBottom[x] : -1;
      if (bottom < 0) continue;
      const n = hash01(x * 0.27 + 4.1);
      const dripping = n <= 0.38 + melt * 0.1;
      const start = n * 0.28;
      const lp = dripping
        ? Math.max(0, Math.min(1, (melt - start) / (1 - start * 0.65)))
        : 0;
      const solidH = dripping
        ? Math.max(1, Math.floor(erodeFrom + (1 - lp) * (bottom - erodeFrom) * 0.35))
        : bottom + 1;
      const sliceW = Math.min(drawStep, sw - x);
      ctx.globalAlpha = 1;
      ctx.drawImage(source, x, 0, sliceW, solidH, x, 0, sliceW, solidH);

      // Soft dissolve band where solid becomes drip
      if (dripping && lp > 0.05) {
        const band = Math.max(2, Math.round(sh * 0.1));
        for (let b = 0; b < band; b++) {
          const bt = b / band;
          const sy = Math.min(sh - 1, solidH + b);
          ctx.globalAlpha = (1 - bt) * (1 - lp * 0.7);
          ctx.drawImage(source, x, sy, sliceW, 1, x, sy, sliceW, 1);
        }
        ctx.globalAlpha = 1;
      }
    }

    // Fewer, fatter ink capsules (not rain threads from 1px stretches)
    const step = Math.max(3, Math.round(5.5 * dpr));
    for (let x = 0; x < sw; x += step) {
      const bottom = inkBottom ? inkBottom[Math.min(sw - 1, x + Math.floor(step / 2))] : Math.floor(sh * 0.78);
      if (bottom < 0) continue;

      const n = hash01(x * 0.27 + 4.1);
      if (n > 0.34 + melt * 0.08) continue;

      const start = n * 0.28;
      const lp = Math.max(0, Math.min(1, (melt - start) / (1 - start * 0.65)));
      if (lp < 0.04) continue;

      const meltY = Math.max(
        1,
        Math.floor(erodeFrom + (1 - lp) * (bottom - erodeFrom) * 0.35),
      );
      const dripLen =
        sh *
        (0.85 + lp * 1.55 + breathe * 0.12) *
        (0.55 + hash01(x * 0.19 + 1.7) * 0.95);

      const baseW = (3.4 + n * 5.2) * dpr;
      const cx0 = x + step * 0.5;

      // Gooey capsule path: neck near glyph → thin mid → fat tip
      const points = 14;
      dctx.beginPath();
      for (let s = 0; s <= points; s++) {
        const t = s / points;
        const wobble =
          Math.sin(t * 5.5 + x * 0.07 + frameRef.current * 0.028) * 1.4 * dpr;
        const neck = 1 - Math.sin(t * Math.PI) * 0.45;
        const bulb = t > 0.72 ? 1 + (t - 0.72) / 0.28 * 1.65 : 1;
        const halfW = (baseW * 0.5) * neck * bulb * (0.75 + lp * 0.35);
        const y = meltY + t * dripLen;
        const px = cx0 + wobble + halfW;
        if (s === 0) dctx.moveTo(px, y);
        else dctx.lineTo(px, y);
      }
      for (let s = points; s >= 0; s--) {
        const t = s / points;
        const wobble =
          Math.sin(t * 5.5 + x * 0.07 + frameRef.current * 0.028) * 1.4 * dpr;
        const neck = 1 - Math.sin(t * Math.PI) * 0.45;
        const bulb = t > 0.72 ? 1 + (t - 0.72) / 0.28 * 1.65 : 1;
        const halfW = (baseW * 0.5) * neck * bulb * (0.75 + lp * 0.35);
        const y = meltY + t * dripLen;
        dctx.lineTo(cx0 + wobble - halfW, y);
      }
      dctx.closePath();

      const grad = dctx.createLinearGradient(0, meltY, 0, meltY + dripLen);
      grad.addColorStop(0, `rgba(232, 238, 245, ${0.85 * lp})`);
      grad.addColorStop(0.35, `rgba(180, 220, 235, ${0.7 * lp})`);
      grad.addColorStop(0.7, `rgba(0, 168, 232, ${0.8 * lp})`);
      grad.addColorStop(1, `rgba(0, 168, 232, ${0.15 * lp})`);
      dctx.fillStyle = grad;
      dctx.globalAlpha = 0.78 + lp * 0.22;
      dctx.fill();

      // Fat tip bead
      const tipX =
        cx0 + Math.sin(frameRef.current * 0.028 + x * 0.07) * 1.4 * dpr;
      const tipY = meltY + dripLen;
      dctx.globalAlpha = 0.8 + lp * 0.15;
      dctx.fillStyle = CYAN_SOFT;
      dctx.beginPath();
      dctx.ellipse(
        tipX,
        tipY,
        baseW * 0.75,
        baseW * (1.4 + lp * 0.9),
        0,
        0,
        Math.PI * 2,
      );
      dctx.fill();
      dctx.globalAlpha = 1;

      // Breakaway spray
      if (
        lp > 0.15 &&
        hash01(x * 0.44 + frameRef.current * 0.05) < 0.18 + lp * 0.15
      ) {
        dropletsRef.current.push({
          x: tipX + (hash01(x + 2) - 0.5) * 5 * dpr,
          y: tipY - hash01(x + 6) * 10 * dpr,
          vx: (hash01(x + 9) - 0.5) * 0.65 * dpr,
          vy: (0.9 + hash01(x + 3) * 2) * dpr,
          life: 0,
          maxLife: 26 + hash01(x + 5) * 40,
          w: (1.1 + hash01(x + 11) * 1.8) * dpr,
          h: (3.2 + hash01(x + 13) * 6) * dpr,
          cyan: hash01(x + 17) > 0.15,
        });
      }
    }

    // Heavy soft blur → melted ink, not digital rain
    ctx.save();
    ctx.filter = `blur(${Math.max(1.1, 1.35 * dpr)}px)`;
    ctx.globalAlpha = 0.95;
    ctx.drawImage(dripLayer, 0, 0);
    ctx.filter = `blur(${Math.max(0.35, 0.4 * dpr)}px)`;
    ctx.globalAlpha = 0.55;
    ctx.drawImage(dripLayer, 0, 0);
    ctx.restore();

    // Droplet spray
    const next: Droplet[] = [];
    for (const drop of dropletsRef.current) {
      drop.life += 1;
      drop.x += drop.vx;
      drop.y += drop.vy;
      drop.vy += 0.07 * dpr;
      drop.h *= 1.018;
      const age = drop.life / drop.maxLife;
      if (age >= 1) continue;
      const alpha = (1 - age) * (1 - age) * 0.95;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = drop.cyan ? CYAN_SOFT : MIST_SOFT;
      ctx.beginPath();
      ctx.ellipse(drop.x, drop.y, drop.w, drop.h, 0, 0, Math.PI * 2);
      ctx.fill();
      next.push(drop);
    }
    dropletsRef.current = next.slice(-260);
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
        dropletsRef.current.length > 0;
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
        wrap.style.setProperty("--dissolve-drip", `${Math.ceil(cssH * 1.75)}px`);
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
      dropletsRef.current = [];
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
      dropletsRef.current = [];
      tweenRef.current = gsap.to(progress.current, {
        value: HOLD,
        duration: TEXT_IN,
        ease: "power3.inOut",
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
          dropletsRef.current = [];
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
