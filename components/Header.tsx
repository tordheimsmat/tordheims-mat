import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

export function Header() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const otherLocale = locale === "sv" ? "en" : "sv";

  const links = [
    { href: "#tjanster", label: t("services") },
    { href: "#om-mig", label: t("about") },
    { href: "#galleri", label: t("gallery") },
    { href: "#kontakt", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-linen-dark bg-linen/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a href="#top" className="font-serif text-2xl font-semibold text-forest">
          {site.name}
        </a>
        <nav className="flex items-center gap-6 text-sm">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-forest">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/"
            locale={otherLocale}
            className="rounded-full border border-forest/30 px-3 py-1 text-forest hover:bg-forest hover:text-linen"
          >
            {t("language")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
