"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BidiText from "@/components/departments/BidiText";
import type { Locale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function DepartmentSpecsTable({
  rows,
  locale,
}: {
  rows: string[][];
  locale: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bodyRows = root.querySelectorAll("tbody tr");
      gsap.set(bodyRows, { opacity: 0, y: 10 });
      gsap.to(bodyRows, {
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
    <div ref={ref} className="mt-4 overflow-x-auto border border-white/10">
      <table className="min-w-full text-start text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.join("|")}
              className={i === 0 ? "bg-white/5 font-medium text-mist" : "text-mist/75"}
            >
              {row.map((cell) => (
                <td
                  key={cell}
                  className="border-t border-white/10 px-3 py-2.5 align-top leading-7"
                >
                  {locale === "fa" ? <BidiText text={cell} /> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
