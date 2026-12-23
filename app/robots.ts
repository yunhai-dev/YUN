import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/site";

const siteUrl = baseUrl.replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/test/", "/share/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
