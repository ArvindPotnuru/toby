import type { MetadataRoute } from "next";
import { SITE_LIVE, siteConfig } from "@/lib/seo-config";

export default function robots(): MetadataRoute.Robots {
  if (!SITE_LIVE) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
