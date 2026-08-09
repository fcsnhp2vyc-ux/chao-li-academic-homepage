import type { MetadataRoute } from "next";
import { navigation } from "@/data/profile";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return navigation.map((item) => ({
    url: new URL(item.href, siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: item.href === "/" ? "monthly" : "yearly",
    priority: item.href === "/" ? 1 : item.href === "/publications" || item.href === "/research" ? 0.8 : 0.6,
  }));
}
