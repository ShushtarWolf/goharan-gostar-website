import { legacyProductRedirect } from "@/lib/mainProducts";

/**
 * Path (without locale) of a catalog product's page.
 * Products that also have a department product page (the video version) link
 * straight to that page; their old /products/<slug>/ URL redirects there.
 * Catalog-only products are not shown on the site; their old URL redirects to
 * the matching product group page.
 */
export function catalogProductPath(slug: string): string {
  return legacyProductRedirect(slug);
}
