import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Proxy (hette "middleware" före Next.js 16) körs före varje sidförfrågan.
// Här väljer den språk. Senare lägger vi till skydd för /admin och /portal.
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
