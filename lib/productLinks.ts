import {
  departmentProductPath,
  getDepartmentProduct,
} from "@/content/departments";

/**
 * Path (without locale) of a catalog product's page.
 * Products that also have a department product page (the video version) link
 * straight to that page; their old /products/<slug>/ URL redirects there.
 * Products without a department page keep /products/<slug>/.
 */
export function catalogProductPath(slug: string): string {
  const found = getDepartmentProduct(slug);
  if (!found) return `products/${slug}`;
  return departmentProductPath(
    found.department.id,
    found.group.id,
    found.product.slug,
  );
}
