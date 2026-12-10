import type { MetadataRoute } from "next";

const routes = ["", "/packages", "/faq", "/testimonial", "/about-me", "/media", "/why-boomingfx", "/our-team", "/contact-us", "/disclaimer", "/refund-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `https://boomingfx.org${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r === "" ? 1 : 0.7,
  }));
}
