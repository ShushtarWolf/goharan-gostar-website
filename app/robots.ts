import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** GitHub Pages stays blocked. The production domain is indexable. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.GITHUB_PAGES === "true") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
