import { ScrollTrigger } from "gsap/ScrollTrigger";
import { frameUrl } from "@/components/FrameStage";
import { wireTypoFrameScrub } from "@/lib/typoReveal";

/**
 * Scroll-scrub frame sequence (canvas), shared by the redesigned inner pages.
 * Same logic as the home page's wireFrameScrub (kept as a copy so the approved
 * home page file is untouched): memory release off screen, mobile letterbox.
 */
const DEFAULT_FRAME_COUNT = 48;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function wireFrameScrub(
  track: HTMLElement,
  canvas: HTMLCanvasElement,
  copy: HTMLElement,
  folder: string,
  eager: boolean,
) {
  const stage =
    track.querySelector<HTMLElement>("[data-frame-stage]") ?? track;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;

  const FRAME_COUNT = Number(track.dataset.frames) || DEFAULT_FRAME_COUNT;
  const frames: (HTMLImageElement | null)[] = Array(FRAME_COUNT).fill(null);

  const pickFrame = (progress: number) => {
    const i = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.round(progress * (FRAME_COUNT - 1))),
    );
    if (frames[i]) return frames[i]!;
    for (let d = 1; d < FRAME_COUNT; d++) {
      if (i - d >= 0 && frames[i - d]) return frames[i - d]!;
      if (i + d < FRAME_COUNT && frames[i + d]) return frames[i + d]!;
    }
    return null;
  };

  // Memory (iOS): the backing store is only reallocated when the stage's size changes,
  // not on every scrub frame, and released while the stage is far off screen.
  let lastImg: HTMLImageElement | null = null;
  let near = true;
  const draw = (img: HTMLImageElement) => {
    lastImg = img;
    if (!near) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (w < 1 || h < 1) return;

    const bw = Math.round(w * dpr);
    const bh = Math.round(h * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0c0e12";
    ctx.fillRect(0, 0, w, h);

    const ir = img.naturalWidth / img.naturalHeight;
    const cr = w / h;
    let dw = w;
    let dh = h;
    let dx = 0;
    let dy = 0;
    // Portrait phones: letterbox a wide frame (e.g. the circular PVA film)
    // so the whole subject stays on screen. Desktop keeps cover-crop.
    const mobileContain =
      track.dataset.mobileContain === "true" && w < 768;
    if (mobileContain) {
      dw = w;
      dh = w / ir;
      if (dh > h) {
        dh = h;
        dw = h * ir;
        dx = (w - dw) / 2;
        dy = 0;
      } else {
        dy = (h - dh) * 0.28;
      }
    } else if (ir > cr) {
      dw = h * ir;
      dx = (w - dw) / 2;
    } else {
      dh = w / ir;
      dy = (h - dh) / 2;
    }
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  const onScrub = (progress: number) => {
    const img = pickFrame(progress);
    if (img) draw(img);
  };

  // Create scrub ST immediately (DOM order) — do not wait on image load.
  wireTypoFrameScrub(copy, track, onScrub);

  const loadFrames = async (again = false) => {
    loaded = true;
    try {
      const first = frames[0] ?? (await loadImage(frameUrl(folder, 0)));
      frames[0] = first;
      draw(lastImg && again ? lastImg : first);
      if (!again) ScrollTrigger.refresh();
    } catch {
      /* poster CSS still shows */
    }

    const BATCH = 6;
    for (let start = 1; start < FRAME_COUNT; start += BATCH) {
      const jobs = [];
      for (let i = start; i < Math.min(start + BATCH, FRAME_COUNT); i++) {
        const idx = i;
        jobs.push(
          loadImage(frameUrl(folder, idx))
            .then((img) => {
              if (!released) frames[idx] = img;
            })
            .catch(() => undefined),
        );
      }
      await Promise.all(jobs);
    }
  };

  // Far off screen (more than ~1.5 screens away): free the canvas backing store and the
  // decoded frames (re-fetched from the HTTP cache on the way back; frame 0 stays as a
  // fallback). The stage is never visible while released, so nothing on screen changes.
  let loaded = eager;
  let released = false;
  if (typeof IntersectionObserver !== "undefined") {
    new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        if (!e) return;
        if (e.isIntersecting) {
          near = true;
          if (released) {
            released = false;
            void loadFrames(true);
          } else if (lastImg) {
            draw(lastImg);
          }
        } else if (loaded) {
          near = false;
          released = true;
          for (let i = 1; i < FRAME_COUNT; i++) frames[i] = null;
          canvas.width = 1;
          canvas.height = 1;
        }
      },
      { rootMargin: "150% 0px 150% 0px" },
    ).observe(track);
  }

  if (eager) {
    void loadFrames();
    return;
  }

  ScrollTrigger.create({
    trigger: track,
    start: "top bottom+=60%",
    once: true,
    onEnter: () => {
      void loadFrames();
    },
  });
}
