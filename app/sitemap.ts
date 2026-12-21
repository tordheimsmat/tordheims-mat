import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Sajtkarta: en lista över alla sidor som Google ska hitta.
// Next.js gör om den till /sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: { sv: site.url, en: `${site.url}/en` },
      },
    },
    {
      url: `${site.url}/en`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: { sv: site.url, en: `${site.url}/en` },
      },
    },
  ];
}
