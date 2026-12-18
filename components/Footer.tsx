import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

export function Footer() {
  const t = useTranslations("Footer");
  const year = 2026;

  return (
    <footer className="bg-forest-dark text-linen/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-sm md:flex-row md:justify-between">
        <p className="font-serif text-xl text-linen">{site.name}</p>
        <p>
          © {year} {site.name}. {t("rights")}
          {site.orgNr && ` · ${t("orgNr")} ${site.orgNr}`}
        </p>
      </div>
    </footer>
  );
}
