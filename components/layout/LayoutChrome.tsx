"use client";

import SiteFooter from "@/components/SiteFooter";
import type { Locale } from "@/lib/i18n";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Path after the locale segment, ignoring optional GitHub Pages basePath. */
function pathAfterLocale(pathname: string, locale: Locale): string[] {
  const parts = (pathname || "/").replace(/\/$/, "").split("/").filter(Boolean);
  const idx = parts.indexOf(locale);
  return idx >= 0 ? parts.slice(idx + 1) : parts;
}

export function OptionalSiteFooter({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? "";
  const rest = pathAfterLocale(pathname, locale);
  // Homepage / preview / dissolution are full-bleed cinematic surfaces.
  if (rest.length === 0 || rest[0] === "preview" || rest[0] === "dissolution") {
    return null;
  }
  return <SiteFooter locale={locale} />;
}

export function MainChrome({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
