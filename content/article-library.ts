import type { Locale } from "@/lib/i18n";

/**
 * Reusable article system (one JSON content file per article in content/articles/).
 * Articles listed here are only served from the preview route
 * /[locale]/preview/articles/<slug>/ until they are approved for publishing.
 */
export type LibraryBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | {
      type: "p";
      text: string;
      /** Inline hyperlinks; offsets are UTF-16 indices into text. */
      links?: { start: number; end: number; href: string }[];
    }
  | { type: "note"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
      cover?: boolean;
    }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "refs"; items: string[] }
  | { type: "sources"; items: { label: string; href: string }[] };

export type LibraryArticle = {
  slug: string;
  locale: Locale;
  title: string;
  subtitle?: string;
  englishTitle?: string;
  /** Article-system category, e.g. "PVA / biodegradable". */
  category: string;
  /** Category as given by the content team, in the article's language. */
  categoryFa?: string;
  tags?: string[];
  /** ISO date (YYYY-MM-DD). */
  date: string;
  excerpt: string;
  cover: string;
  /** Footer department button; defaults to the biodegradable (PVA) department. */
  departmentLink?: { href: string; fa: string; en: string };
  blocks: LibraryBlock[];
};
