"use client";

/**
 * Cinematic Dissolution experience — typography as the subject.
 * Six scroll-scrubbed stages: contact → hydration → perforation →
 * dissolution → dispersion → diffusion. Canvas rasterizes joined
 * Persian/English once (no grapheme splits).
 */

import type { Locale } from "@/lib/i18n";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMemo, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Stage = {
  id: string;
  en: string;
  fa: string;
};

const STAGES: Stage[] = [
  { id: "contact", en: "Contact", fa: "تماس" },
  { id: "hydration", en: "Hydration", fa: "جذب آب" },
  { id: "perforation", en: "Perforation", fa: "ایجاد سوراخ‌ها" },
  { id: "dissolution", en: "Dissolution", fa: "انحلال" },
  { id: "dispersion", en: "Dispersion", fa: "پراکنش" },
  { id: "diffusion", en: "Diffusion", fa: "پخش یکنواخت" },
];

type Particle = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
  c: string;
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hash01(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function waitFonts(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return document.fonts.ready.then(() => undefined);
}

function paintIceText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  font: string,
  align: CanvasTextAlign,
  maxWidth?: number,
) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.direction = align === "right" || align === "end" ? "rtl" : "ltr";

  // Soft underwater glow
  ctx.shadowColor = "rgba(57, 169, 201, 0.55)";
  ctx.shadowBlur = 28;
  const metrics = ctx.measureText(text);
  const w = Math.min(metrics.width, maxWidth ?? metrics.width);
  const h = Number.parseFloat(font) || 64;
  const grad = ctx.createLinearGradient(x - w / 2, y - h * 0.55, x + w / 2, y + h * 0.65);
  grad.addColorStop(0, "rgba(234, 245, 245, 0.95)");
  grad.addColorStop(0.28, "rgba(168, 229, 232, 0.9)");
  grad.addColorStop(0.55, "rgba(120, 210, 220, 0.82)");
  grad.addColorStop(0.78, "rgba(57, 169, 201, 0.78)");
  grad.addColorStop(1, "rgba(23, 98, 125, 0.72)");
  ctx.fillStyle = grad;
  if (maxWidth) ctx.fillText(text, x, y, maxWidth);
  else ctx.fillText(text, x, y);

  // Crystalline rim highlight
  ctx.shadowBlur = 0;
  ctx.lineWidth = Math.max(1, h * 0.018);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  if (maxWidth) ctx.strokeText(text, x, y, maxWidth);
  else ctx.strokeText(text, x, y);

  // Subtle top specular (kept small so it reads as ice edge, not a floating cap)
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
  ctx.beginPath();
  ctx.ellipse(x, y - h * 0.28, Math.min(w * 0.22, h * 0.55), h * 0.06, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export default function DissolutionExperience({ locale }: { locale: Locale }) {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceRef = useRef<HTMLCanvasElement | null>(null);
  const bufferRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const progress = useRef({ value: 0 });
  const stageIndexRef = useRef(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [ready, setReady] = useState(false);

  const copy = useMemo(
    () => ({
      enTitle: "Dissolution",
      faTitle: "انحلال",
      taglineEn: "A fluid transformation",
      taglineFa: "تحولی در دل آب",
      scrollHint: locale === "fa" ? "برای تماشای انحلال اسکرول کنید" : "Scroll to witness dissolution",
    }),
    [locale],
  );

  const rasterize = () => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return false;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssW = stage.clientWidth;
    const cssH = stage.clientHeight;
    if (cssW < 2 || cssH < 2) return false;

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;

    const source = document.createElement("canvas");
    source.width = canvas.width;
    source.height = canvas.height;
    const sctx = source.getContext("2d");
    if (!sctx) return false;

    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.clearRect(0, 0, cssW, cssH);

    const enSize = Math.min(96, Math.max(42, cssW * 0.085));
    const faSize = Math.min(88, Math.max(40, cssW * 0.078));
    const rootStyles = getComputedStyle(document.documentElement);
    const latinFamily =
      rootStyles.getPropertyValue("--font-latin").trim() || "Inter, system-ui, sans-serif";
    const kalamehFamily =
      rootStyles.getPropertyValue("--font-kalameh").trim() || "Tahoma, sans-serif";
    const enFont = `700 ${enSize}px ${latinFamily}, Inter, system-ui, sans-serif`;
    const faFont = `700 ${faSize}px ${kalamehFamily}, Tahoma, sans-serif`;

    const cx = cssW / 2;
    const cy = cssH * 0.42;
    paintIceText(sctx, copy.enTitle, cx, cy - faSize * 0.55, enFont, "center");
    paintIceText(sctx, copy.faTitle, cx, cy + enSize * 0.55, faFont, "center");

    sourceRef.current = source;
    const buffer = document.createElement("canvas");
    buffer.width = source.width;
    buffer.height = source.height;
    bufferRef.current = buffer;

    // Seed particles from opaque glyphs for late stages
    const data = sctx.getImageData(0, 0, source.width, source.height).data;
    const particles: Particle[] = [];
    const step = Math.max(3, Math.round(3 * dpr));
    for (let y = 0; y < source.height; y += step) {
      for (let x = 0; x < source.width; x += step) {
        const i = (y * source.width + x) * 4;
        const a = data[i + 3];
        if (a < 40) continue;
        if (hash01(x * 0.13 + y * 0.29) > 0.42) continue;
        const n = hash01(x * 0.07 + y * 0.11);
        particles.push({
          x,
          y,
          ox: x,
          oy: y,
          vx: 0,
          vy: 0,
          r: (0.7 + n * 1.8) * dpr,
          a: a / 255,
          c:
            n > 0.55
              ? "rgba(120, 210, 220, 0.9)"
              : n > 0.25
                ? "rgba(168, 229, 232, 0.85)"
                : "rgba(234, 245, 245, 0.8)",
        });
      }
    }
    particlesRef.current = particles;
    return true;
  };

  const paint = (p: number) => {
    const canvas = canvasRef.current;
    const source = sourceRef.current;
    if (!canvas || !source) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const stageCount = STAGES.length;
    const scaled = Math.min(0.999, Math.max(0, p)) * stageCount;
    const index = Math.min(stageCount - 1, Math.floor(scaled));
    const local = scaled - index;
    if (stageIndexRef.current !== index) {
      stageIndexRef.current = index;
      setStageIndex(index);
    }

    // Ambient aquatic field
    const abyss = ctx.createRadialGradient(w * 0.5, h * 0.35, 0, w * 0.5, h * 0.5, w * 0.7);
    abyss.addColorStop(0, "rgba(57, 169, 201, 0.12)");
    abyss.addColorStop(0.45, "rgba(13, 43, 64, 0.15)");
    abyss.addColorStop(1, "rgba(7, 27, 43, 0)");
    ctx.fillStyle = abyss;
    ctx.fillRect(0, 0, w, h);

    // --- Stage rendering ---
    if (index <= 3) {
      // Progressive degradation into a reused buffer (GPU-friendly ops)
      let buf = bufferRef.current;
      if (!buf || buf.width !== w || buf.height !== h) {
        buf = document.createElement("canvas");
        buf.width = w;
        buf.height = h;
        bufferRef.current = buf;
      }
      const bctx = buf.getContext("2d");
      if (!bctx) return;
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.clearRect(0, 0, w, h);
      bctx.drawImage(source, 0, 0);

      if (index >= 1) {
        // Hydration: water tint within glyph mass
        const soften = index === 1 ? 0.25 + local * 0.7 : 0.85;
        bctx.globalCompositeOperation = "source-atop";
        bctx.fillStyle = `rgba(120, 210, 220, ${0.12 + soften * 0.28})`;
        bctx.fillRect(0, 0, w, h);
        // Internal water pockets
        bctx.globalCompositeOperation = "destination-out";
        const pocketCell = Math.max(8, Math.round(14 * dpr));
        for (let y = Math.floor(h * 0.28); y < h * 0.55; y += pocketCell) {
          for (let x = Math.floor(w * 0.2); x < w * 0.8; x += pocketCell) {
            const n = hash01(x * 0.21 + y * 0.17);
            if (n > 0.2 + local * 0.45) continue;
            bctx.beginPath();
            bctx.arc(x, y, pocketCell * (0.12 + n * 0.28) * soften, 0, Math.PI * 2);
            bctx.fill();
          }
        }
        bctx.globalCompositeOperation = "source-over";
      }

      if (index >= 2) {
        // Perforation: destination-out holes grow through the letterforms
        const amount = index === 2 ? 0.28 + local * 0.72 : 0.92 + local * 0.08;
        const cell = Math.max(5, Math.round(8 * dpr));
        bctx.globalCompositeOperation = "destination-out";
        for (let y = Math.floor(h * 0.22); y < h * 0.62; y += cell) {
          for (let x = Math.floor(w * 0.12); x < w * 0.88; x += cell) {
            const n = hash01(x * 0.17 + y * 0.23 + 9);
            if (n > amount) continue;
            const rad = cell * (0.28 + n * 0.7) * (0.75 + amount * 0.5);
            bctx.beginPath();
            bctx.arc(x + n * cell * 0.4, y + hash01(x + y) * cell * 0.4, rad, 0, Math.PI * 2);
            bctx.fill();
          }
        }
        bctx.globalCompositeOperation = "source-over";
      }

      if (index >= 3) {
        // Dissolution: jagged edge bite + crumbs leaving the form
        const erode = 0.3 + local * 0.75;
        const cell = Math.max(5, Math.round(8 * dpr));
        bctx.globalCompositeOperation = "destination-out";
        for (let y = Math.floor(h * 0.2); y < h * 0.65; y += cell) {
          for (let x = Math.floor(w * 0.1); x < w * 0.9; x += cell) {
            const n = hash01(x * 0.31 + y * 0.19 + Math.floor(local * 12));
            if (n > erode) continue;
            const rad = cell * (0.35 + n * 0.9) * erode;
            bctx.beginPath();
            bctx.ellipse(
              x + (n - 0.5) * cell,
              y + hash01(x * 0.5) * cell,
              rad * (0.7 + n),
              rad * (1.1 + n * 0.8),
              n * Math.PI,
              0,
              Math.PI * 2,
            );
            bctx.fill();
          }
        }
        bctx.globalCompositeOperation = "source-over";

        ctx.save();
        for (let k = 0; k < 48; k++) {
          const n = hash01(k * 1.7 + local * 8 + index);
          const px = w * (0.22 + n * 0.56);
          const py =
            h * (0.28 + hash01(k + 3) * 0.32) + local * 55 * dpr * hash01(k + 5);
          ctx.globalAlpha = (1 - local * 0.35) * 0.5;
          ctx.fillStyle = n > 0.5 ? "rgba(120,210,220,0.85)" : "rgba(234,245,245,0.75)";
          ctx.beginPath();
          ctx.arc(px, py, (0.7 + n * 1.4) * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Contact / hydration droplets around letters
      if (index <= 1) {
        const dropletCount = index === 0 ? 10 + Math.floor(local * 14) : 18;
        ctx.save();
        for (let k = 0; k < dropletCount; k++) {
          const n = hash01(k * 2.1 + 4);
          const orbit = (0.18 + n * 0.22) * Math.min(w, h);
          const ang = n * Math.PI * 2 + local * (index === 0 ? 0.4 : 0.8);
          const px = w * 0.5 + Math.cos(ang) * orbit * (0.7 + hash01(k) * 0.5);
          const py = h * 0.42 + Math.sin(ang) * orbit * 0.35;
          ctx.globalAlpha = 0.25 + n * 0.45;
          ctx.fillStyle = "rgba(168, 229, 232, 0.85)";
          ctx.beginPath();
          ctx.ellipse(px, py, (1.2 + n * 2.2) * dpr, (2.2 + n * 3.5) * dpr, ang, 0, Math.PI * 2);
          ctx.fill();
        }
        // Gentle ripple rings
        if (index === 0) {
          ctx.strokeStyle = `rgba(120, 210, 220, ${0.15 + local * 0.25})`;
          ctx.lineWidth = 1.2 * dpr;
          for (let r = 0; r < 3; r++) {
            const rad = (40 + r * 28 + local * 50) * dpr;
            ctx.beginPath();
            ctx.ellipse(w * 0.5, h * 0.42, rad * 1.6, rad * 0.45, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      const swell = index === 1 ? 1 + local * 0.018 : 1;
      ctx.save();
      ctx.translate(w / 2, h * 0.42);
      ctx.scale(swell, swell);
      ctx.translate(-w / 2, -h * 0.42);
      if (index === 1) {
        ctx.filter = `blur(${(0.35 + local * 1.1) * dpr}px)`;
        ctx.globalAlpha = 0.94 - local * 0.1;
      } else if (index >= 2) {
        ctx.globalAlpha = 1 - local * (index === 3 ? 0.25 : 0.08);
      }
      ctx.drawImage(buf, 0, 0);
      ctx.restore();
    }

    if (index >= 4) {
      // Dispersion / Diffusion — particle field from letter mass
      const particles = particlesRef.current;
      const disperse = index === 4 ? local : 1;
      const diffuse = index === 5 ? local : 0;

      ctx.save();
      for (const particle of particles) {
        const n = hash01(particle.ox * 0.02 + particle.oy * 0.03);
        const ang = n * Math.PI * 2;
        const burst = (30 + n * 140) * dpr * disperse;
        const turbX = Math.sin(particle.oy * 0.01 + disperse * 4) * 18 * dpr * disperse;
        const turbY = Math.cos(particle.ox * 0.01 + disperse * 3) * 22 * dpr * disperse;

        let x = particle.ox + Math.cos(ang) * burst + turbX;
        let y = particle.oy + Math.sin(ang) * burst * 0.85 + turbY + disperse * 20 * dpr;

        if (diffuse > 0) {
          // Settle toward a calm uniform field
          const tx = (hash01(particle.ox + 1) * w);
          const ty = (hash01(particle.oy + 2) * h);
          x = x + (tx - x) * (0.35 + diffuse * 0.55);
          y = y + (ty - y) * (0.35 + diffuse * 0.55);
        }

        const alpha =
          particle.a *
          (index === 4 ? 0.55 + (1 - local) * 0.35 : 0.35 * (1 - diffuse * 0.55));
        if (alpha < 0.03) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = particle.c;
        ctx.beginPath();
        ctx.arc(x, y, particle.r * (1 + disperse * 0.35), 0, Math.PI * 2);
        ctx.fill();

        // Short fluid trail during dispersion
        if (index === 4 && local > 0.15) {
          ctx.globalAlpha = alpha * 0.25;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - Math.cos(ang) * 8 * dpr, y - Math.sin(ang) * 8 * dpr);
          ctx.strokeStyle = particle.c;
          ctx.lineWidth = Math.max(0.5, particle.r * 0.45);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Ghost of letter barely visible at start of dispersion
      if (index === 4 && local < 0.45) {
        ctx.save();
        ctx.globalAlpha = (1 - local / 0.45) * 0.22;
        ctx.filter = `blur(${(1 + local * 4) * dpr}px)`;
        ctx.drawImage(source, 0, 0);
        ctx.restore();
      }
    }

    // Floating micro-bubbles throughout (tied to process intensity)
    const bubbleIntensity = index < 5 ? 0.25 + index * 0.08 + local * 0.1 : 0.15 * (1 - local);
    ctx.save();
    for (let k = 0; k < 24; k++) {
      const n = hash01(k * 3.3 + index * 0.2);
      const bx = w * hash01(k * 1.1);
      const by = h * ((hash01(k * 2.2) + p * 0.15) % 1);
      ctx.globalAlpha = bubbleIntensity * (0.15 + n * 0.35);
      ctx.strokeStyle = "rgba(168, 229, 232, 0.7)";
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath();
      ctx.arc(bx, by, (1.5 + n * 4) * dpr, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      const canvas = canvasRef.current;
      if (!root || !canvas) return;

      let killed = false;
      waitFonts().then(() => {
        if (killed) return;
        if (!rasterize()) return;
        setReady(true);
        paint(0);
      });

      const reduced = prefersReducedMotion();
      if (reduced) {
        progress.current.value = 0;
        return;
      }

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        onUpdate: (self) => {
          progress.current.value = self.progress;
          paint(self.progress);
        },
      });

      const onResize = () => {
        rasterize();
        paint(progress.current.value);
      };
      window.addEventListener("resize", onResize);

      return () => {
        killed = true;
        st.kill();
        window.removeEventListener("resize", onResize);
      };
    },
    { dependencies: [copy.enTitle, copy.faTitle], scope: rootRef },
  );

  const stage = STAGES[stageIndex];

  return (
    <section
      ref={rootRef}
      className="dissolution-experience relative bg-[var(--dissolve-abyss,#071b2b)] text-[var(--dissolve-ice,#eaf5f5)] max-md:min-h-[520svh] md:min-h-[620svh]"
      aria-label={locale === "fa" ? "تجربه انحلال" : "Dissolution experience"}
    >
      <div
        ref={stageRef}
        className="dissolution-experience__stage sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden"
      >
        <div className="dissolution-ambient pointer-events-none absolute inset-0" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(57,169,201,0.18), transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(120,210,220,0.08), transparent 45%), linear-gradient(180deg, #071b2b 0%, #0d2b40 48%, #071b2b 100%)",
          }}
          aria-hidden
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden
        />

        {/* Accessible text for a11y / no-canvas */}
        <h1 className="sr-only">
          {copy.enTitle} — {copy.faTitle}
        </h1>

        <div className="relative z-10 mt-auto flex w-full flex-col items-center gap-3 px-6 pb-28 pt-24 text-center md:pb-14">
          <p
            className={`text-sm tracking-[0.04em] text-[rgba(168,229,232,0.85)] transition-opacity duration-500 md:text-base ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="font-latin">{copy.taglineEn}</span>
            <span className="mx-2 text-[rgba(120,210,220,0.45)]" aria-hidden>
              |
            </span>
            <span className="font-[family-name:var(--font-kalameh)]">{copy.taglineFa}</span>
          </p>

          <div
            className="mt-2 flex flex-col items-center gap-1"
            aria-live="polite"
          >
            <span className="text-[0.7rem] uppercase tracking-[0.22em] text-[rgba(120,210,220,0.55)]">
              {locale === "fa" ? `مرحله ${stageIndex + 1} از ۶` : `Stage ${stageIndex + 1} of 6`}
            </span>
            <span className="font-display text-lg font-semibold text-[rgba(234,245,245,0.92)] md:text-xl">
              {locale === "fa" ? (
                <>
                  {stage.fa}
                  <span className="mx-2 text-[rgba(120,210,220,0.4)]">·</span>
                  <span className="font-latin font-medium tracking-wide">{stage.en}</span>
                </>
              ) : (
                <>
                  {stage.en}
                  <span className="mx-2 text-[rgba(120,210,220,0.4)]">·</span>
                  <span className="font-[family-name:var(--font-kalameh)] font-medium">
                    {stage.fa}
                  </span>
                </>
              )}
            </span>
          </div>

          <ol className="mt-3 flex max-w-lg flex-wrap items-center justify-center gap-1.5" aria-hidden>
            {STAGES.map((s, i) => (
              <li
                key={s.id}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === stageIndex
                    ? "w-8 bg-[rgb(57,169,201)]"
                    : i < stageIndex
                      ? "w-3 bg-[rgba(120,210,220,0.55)]"
                      : "w-3 bg-[rgba(120,210,220,0.18)]"
                }`}
              />
            ))}
          </ol>

          <p className="mt-4 text-xs text-[rgba(168,229,232,0.45)] md:text-sm">
            {copy.scrollHint}
          </p>
        </div>
      </div>
    </section>
  );
}
