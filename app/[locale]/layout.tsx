import type { Metadata } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MotionProvider } from "@/components/Reveal";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site";
import "../globals.css";

// Typsnitten laddas här och får CSS-variabler. Själva valet görs i globals.css.
const heading = Gloock({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Bygg en statisk version av sidan för varje språk.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const path = locale === routing.defaultLocale ? "/" : `/${locale}`;
  return {
    // metadataBase gör att alla relativa länkar blir fullständiga adresser.
    metadataBase: new URL(site.url),
    title: t("title"),
    description: t("description"),
    // Berättar för Google vilken adress som är "originalet" och att
    // det finns en svensk och en engelsk version av samma sida.
    alternates: {
      canonical: path,
      languages: { sv: "/", en: "/en", "x-default": "/" },
    },
    // Hur sidan ser ut när någon delar länken (LinkedIn, Messenger m.fl.).
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: t("title"),
      description: t("description"),
      locale: locale === "sv" ? "sv_SE" : "en_GB",
      images: [{ url: "/images/ballotine.jpg", alt: site.name }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
