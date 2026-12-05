"use client";

import { useState } from "react";
import BidiText from "@/components/departments/BidiText";
import { typo } from "@/components/layout/typography";
import TransitionLink from "@/components/motion/TransitionLink";
import type { Locale } from "@/lib/i18n";

export type FamilyChoice = {
  id: string;
  title: string;
  intro: string;
  products: { slug: string; name: string; href: string; path: string }[];
};

export default function FamilySelector({
  locale,
  families,
  label,
}: {
  locale: Locale;
  families: FamilyChoice[];
  label: string;
}) {
  const [active, setActive] = useState(families[0]?.id ?? "");
  const current = families.find((family) => family.id === active) ?? families[0];
  if (!current) return null;

  return (
    <div>
      <div role="tablist" aria-label={label} className="grid gap-4 md:grid-cols-2">
        {families.map((family) => {
          const selected = family.id === current.id;
          return (
            <button
              key={family.id}
              type="button"
              role="tab"
              id={`family-tab-${family.id}`}
              aria-selected={selected}
              aria-controls={`family-panel-${family.id}`}
              onClick={() => setActive(family.id)}
              className={`min-h-32 rounded-2xl border px-6 py-8 text-start font-display text-xl leading-snug transition md:min-h-40 md:text-2xl ${
                selected
                  ? "border-cyan bg-cyan/10 text-cyan"
                  : "border-white/15 bg-white/[0.03] text-mist hover:border-cyan/45 hover:text-mist"
              }`}
            >
              {locale === "fa" ? <BidiText text={family.title} /> : family.title}
            </button>
          );
        })}
      </div>

      {families.map((family) => {
        const selected = family.id === current.id;
        return (
          <div
            key={family.id}
            role="tabpanel"
            id={`family-panel-${family.id}`}
            aria-labelledby={`family-tab-${family.id}`}
            hidden={!selected}
            className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8 md:px-8"
          >
            <p className={typo.bodyOnDarkSm}>
              {locale === "fa" ? <BidiText text={family.intro} /> : family.intro}
            </p>
            <ul className="mt-8">
              {family.products.map((product) => (
                <li key={product.slug} className="border-t border-white/10">
                  <TransitionLink
                    href={product.href}
                    locale={locale}
                    path={product.path}
                    className="flex items-center justify-between gap-4 py-5 text-lg font-medium text-mist transition hover:text-cyan md:py-6 md:text-2xl"
                  >
                    <span>
                      {locale === "fa" ? (
                        <BidiText text={product.name} />
                      ) : (
                        product.name
                      )}
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
