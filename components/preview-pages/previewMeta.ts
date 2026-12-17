import type { Metadata } from "next";

/** Preview-only redesigns (GC-8): not linked, not in the sitemap, not indexed. */
export function previewMetadata(title: string): Metadata {
  return {
    title: `Preview: ${title} | GXPORE`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
  };
}
