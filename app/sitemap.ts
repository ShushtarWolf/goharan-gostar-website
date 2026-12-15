import { articlesFor } from "@/content/articles";
import { publishedLibraryArticlesFor } from "@/content/published-articles";
import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/fa/articles/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  for (const article of articlesFor("fa")) {
    entries.push({
      url: `${base}/fa/articles/${article.slug}/`,
      lastModified: new Date(article.publishedIso),
      changeFrequency: "yearly",
      priority: 0.8,
    });
  }

  for (const article of publishedLibraryArticlesFor("fa")) {
    entries.push({
      url: `${base}/fa/articles/${article.slug}/`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly",
      priority: 0.8,
    });
  }

  return entries;
}