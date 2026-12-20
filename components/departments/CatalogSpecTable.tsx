"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BidiText from "@/components/departments/BidiText";
import type { CatalogSpecRow } from "@/content/catalog-specs";
import type { Locale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CatalogSpecTable({
  rows,
  locale,
}: {
  rows: CatalogSpecRow[];
  locale: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const items = root.querySelectorAll<HTMLElement>("[data-spec-row]");
      gsap.set(items, { opacity: 0, y: 10 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="mt-5 max-w-4xl border border-white/10">
      <div className="hidden bg-white/[0.05] text-xs font-medium text-mist/80 sm:grid sm:grid-cols-[minmax(170px,30%)_1fr]">
        <div className="border-e border-white/10 px-4 py-3">مشخصه</div>
        <div className="px-4 py-3">مقدار</div>
      </div>

      <dl className="divide-y divide-white/10">
        {rows.map((row) => (
          <div
            key={row.label}
            data-spec-row
            className="grid grid-cols-1 sm:grid-cols-[minmax(170px,30%)_1fr]"
          >
            <dt className="bg-white/[0.03] px-4 pb-1 pt-3 text-xs font-medium text-cyan/90 sm:border-e sm:border-white/10 sm:py-3 sm:text-sm sm:text-mist">
              {locale === "fa" ? <BidiText text={row.label} /> : row.label}
            </dt>
            <dd className="min-w-0 break-words px-4 pb-3 pt-1 text-sm leading-7 text-mist/80 sm:py-3">
              {locale === "fa" ? <BidiText text={row.value} /> : row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
