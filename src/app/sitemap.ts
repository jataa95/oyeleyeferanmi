import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { works } from "@/content/works";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...works.map((w) => ({ url: `${site.url}/works/${w.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
