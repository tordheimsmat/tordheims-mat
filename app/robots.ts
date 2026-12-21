import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// robots.txt: säger till sökmotorer vad de får läsa och var sajtkartan finns.
// Inloggade delar (/admin, /portal) ska aldrig synas i Google.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/portal", "/en/admin", "/en/portal"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
