"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wireFrameScrub } from "@/lib/frameScrub";
import {
  wireContentReveal,
  wirePhotoEnter,
  wireTypoScroll,
} from "@/lib/typoReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Motion root for the redesigned company pages. Same wiring order as the home page:
 * frame scrubs first (top to bottom), then typography scenes, then the remaining copy.
 * Pages without a frame hero simply have no [data-frame-section].
 */
export default function CompanyPageShell({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      root.querySelectorAll<HTMLElement>("[data-frame-section]").forEach((track) => {
        const canvas = track.querySelector("canvas");
        const copy = track.querySelector<HTMLElement>("[data-copy]");
        // Phones load the portrait-cropped folder when the hero has one.
        const phone = matchMedia("(max-width: 767px)").matches;
        const folder =
          (phone && track.dataset.folderMobile) || track.dataset.folder;
        if (!canvas || !copy || !folder) return;
        wireFrameScrub(track, canvas, copy, folder, track.dataset.eager === "true");
      });

      root.querySelectorAll<HTMLElement>("[data-typo-scene]").forEach((section) => {
        section.querySelectorAll<HTMLElement>("[data-typo]").forEach((el) => {
          wireTypoScroll(el, {
            trigger: section,
            start: "top 90%",
            end: "center center",
          });
        });
      });

      root.querySelectorAll<HTMLElement>("[data-typo]").forEach((el) => {
        if (el.closest("[data-frame-section]")) return;
        if (el.closest("[data-typo-scene]")) return;
        wireTypoScroll(el);
      });

      const photos = root.querySelectorAll<HTMLElement>("[data-photo]");
      if (photos.length) wirePhotoEnter(Array.from(photos));
      const reveals = Array.from(
        root.querySelectorAll<HTMLElement>("[data-reveal]"),
      ).filter((el) => !el.closest("[data-frame-section]"));
      if (reveals.length) wireContentReveal(reveals);

      const refresh = () => ScrollTrigger.refresh();
      void document.fonts.ready.then(refresh);
      requestAnimationFrame(refresh);
    },
    { scope: rootRef, dependencies: [] },
  );

  return (
    <div ref={rootRef} className="relative bg-graphite text-mist">
      {children}
    </div>
  );
}
