import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pl", "en"],
  defaultLocale: "pl",
  localePrefix: "as-needed",
  // Polish is the fixed default locale at "/" — no auto-detection
  // based on the browser's Accept-Language header.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
