import type { CategoryId } from "@/content/categories";
import {
  departmentProductPath,
  departments,
  getDepartmentProduct,
} from "@/content/departments";
import type { IndustryId } from "@/content/industries";
import { getProduct, products } from "@/content/products";
import type { Localized } from "@/lib/i18n";

/**
 * The 32 main products (7 biodegradable PVA + 25 industrial membranes) from
 * content/departments.ts. Only these products are listed on the site; the
 * catalog-only entries in content/products.ts are not shown anywhere and their
 * old /products/<slug>/ URLs redirect to the matching group page.
 */
export type MainProduct = {
  slug: string;
  /** Path without locale of the product's video page. */
  path: string;
  name: Localized<string>;
  intro: Localized<string>;
  category: CategoryId;
  industries: IndustryId[];
  /** Representative frame from the product's new scroll-scrub video. */
  image: string;
};

const GROUP_CATEGORY: Record<string, CategoryId> = {
  "pva-compound": "pva-biodegradable",
  "water-soluble-films": "pva-biodegradable",
  "medical-equipment": "medical-devices",
  "laboratory-filters": "laboratory-filtration",
  "air-care": "air-care",
  industrial: "industrial",
  "water-filters": "water-filtration",
  "oil-gas": "oil-gas",
  stationery: "writing-instruments",
  "food-beverage": "food-and-beverage",
};

const GROUP_INDUSTRY: Record<string, IndustryId> = {
  "pva-compound": "pva-biodegradable",
  "water-soluble-films": "pva-biodegradable",
  "medical-equipment": "medical-pharmaceutical",
  "laboratory-filters": "laboratory",
  "air-care": "health-environment",
  industrial: "industrial-tools",
  "water-filters": "water-wastewater",
  "oil-gas": "oil-gas-petrochemical",
  stationery: "stationery",
  "food-beverage": "food-beverage",
};

export const mainProducts: MainProduct[] = departments
  .flatMap((department) =>
    department.groups.flatMap((group) =>
      group.products.map((product) => {
        const catalog = getProduct(product.slug);
        return {
          slug: product.slug,
          path: departmentProductPath(department.id, group.id, product.slug),
          name: product.name,
          intro: catalog?.intro ?? product.intro,
          category: catalog?.category ?? GROUP_CATEGORY[group.id] ?? "industrial",
          industries:
            catalog?.industries?.length
              ? catalog.industries
              : [GROUP_INDUSTRY[group.id] ?? "industrial-tools"],
          image: `/frames/product-${product.slug}/000.webp`,
        };
      }),
    ),
  )
  .sort((a, b) => a.slug.localeCompare(b.slug));

if (mainProducts.length !== 32) {
  throw new Error(`Expected 32 main products, found ${mainProducts.length}`);
}

export function isMainProduct(slug: string) {
  return Boolean(getDepartmentProduct(slug));
}

export function mainProductsByIndustry(industry: IndustryId | "all") {
  if (industry === "all") return mainProducts;
  return mainProducts.filter((p) => p.industries.includes(industry));
}

const CATEGORY_GROUP_PATH: Partial<Record<CategoryId, string>> = {
  "pva-biodegradable": "departments/biodegradable",
  "medical-devices": "departments/industrial-membranes/medical-equipment",
  "laboratory-filtration": "departments/industrial-membranes/laboratory-filters",
  "air-care": "departments/industrial-membranes/air-care",
  industrial: "departments/industrial-membranes/industrial",
  "water-filtration": "departments/industrial-membranes/water-filters",
  "oil-gas": "departments/industrial-membranes/oil-gas",
  "writing-instruments": "departments/industrial-membranes/stationery",
  "food-and-beverage": "departments/industrial-membranes/food-beverage",
};

/**
 * Where an old /products/<slug>/ URL goes (path without locale):
 * - one of the 32 main products: its video product page
 * - any other catalog product: the matching product group page
 */
export function legacyProductRedirect(slug: string): string {
  const found = getDepartmentProduct(slug);
  if (found) {
    return departmentProductPath(
      found.department.id,
      found.group.id,
      found.product.slug,
    );
  }
  const catalog = products.find((p) => p.slug === slug);
  return (catalog && CATEGORY_GROUP_PATH[catalog.category]) || "products";
}
