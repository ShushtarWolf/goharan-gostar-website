import { articlesFor } from "@/content/articles";
import {
  biodegradableSlugs,
  departmentProductPath,
  getDepartmentProduct,
  membraneGroups,
  membraneProductParams,
} from "@/content/departments";
import { articlesFor as knowledgeFor, newsFor } from "@/content/editorial";
import { industryIds } from "@/content/industries";
import { products } from "@/content/products";
import { publishedLibraryArticlesFor } from "@/content/published-articles";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const staticPaths = [
  "",
  "about",
  "applications",
  "articles",
  "career",
  "catalogs",
  "contact",
  "departments",
  "departments/biodegradable",
  "departments/industrial-membranes",
  "dissolution",
  "faq",
  "industries",
  "knowledge",
  "news",
  "products",
  "responsibility",
  "sintered-porous-plastic",
] as const;

function pageUrl(base: string, locale: string, path: string): string {
  const suffix = path ? `/${path}/` : "/";
  return `${base}/${locale}${suffix}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const urls = new Set<string>();

  for (const locale of locales) {
    for (const path of staticPaths) {
      urls.add(pageUrl(base, locale, path));
    }

    for (const slug of biodegradableSlugs()) {
      urls.add(
        pageUrl(base, locale, departmentProductPath("biodegradable", "", slug)),
      );
    }

    for (const group of membraneGroups()) {
      urls.add(
        pageUrl(base, locale, `departments/industrial-membranes/${group.id}`),
      );
    }

    for (const item of membraneProductParams()) {
      urls.add(
        pageUrl(
          base,
          locale,
          departmentProductPath("industrial-membranes", item.group, item.slug),
        ),
      );
    }

    for (const id of industryIds) {
      urls.add(pageUrl(base, locale, `industries/${id}`));
    }

    // Catalog pages that are not redirected to a department product page.
    for (const product of products) {
      if (getDepartmentProduct(product.slug)) continue;
      urls.add(pageUrl(base, locale, `products/${product.slug}`));
    }
  }

  for (const article of articlesFor("fa")) {
    urls.add(pageUrl(base, "fa", `articles/${article.slug}`));
  }
  for (const article of publishedLibraryArticlesFor("fa")) {
    urls.add(pageUrl(base, "fa", `articles/${article.slug}`));
  }
  for (const article of knowledgeFor("fa")) {
    urls.add(pageUrl(base, "fa", `knowledge/${article.slug}`));
  }
  for (const item of newsFor("fa")) {
    urls.add(pageUrl(base, "fa", `news/${item.slug}`));
  }

  return [...urls].sort().map((url) => ({
    url,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: url.endsWith("/fa/") || url.endsWith("/en/") ? 1 : 0.7,
  }));
}
