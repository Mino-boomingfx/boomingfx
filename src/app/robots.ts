import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: "https://boomingfx.org/sitemap.xml",
    host: "https://boomingfx.org",
  };
}
