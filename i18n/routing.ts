import { defineRouting } from "next-intl/routing";

// Svenska är standard och visas utan prefix (/), engelska ligger under /en.
export const routing = defineRouting({
  locales: ["sv", "en"],
  defaultLocale: "sv",
  localePrefix: "as-needed",
  // Visa alltid svenska på "/", oavsett webbläsarens språk.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
