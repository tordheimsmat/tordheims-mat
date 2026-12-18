import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

const gallery = [
  { src: "/images/rabiff-vit.jpg", alt: "Råbiff med dragonmajonnäs på vit tallrik" },
  { src: "/images/gnudi.jpg", alt: "Ricottagnudi i koleldad tomatbuljong" },
  { src: "/images/ballotine-vin.jpg", alt: "Kycklingballotine med vin jaune-sås och ett glas vitt vin" },
  { src: "/images/parfait.jpg", alt: "Äppel- och kumminparfait med mandelkaka" },
  { src: "/images/pannacotta-vin.jpg", alt: "Gorgonzolapannacotta med päron och ett glas sött vin" },
  { src: "/images/gnudi-bord.jpg", alt: "Ricottagnudi med ett glas rött vin på ett träbord" },
  { src: "/images/ballotine.jpg", alt: "Kycklingballotine på mörk tallrik" },
  { src: "/images/pannacotta.jpg", alt: "Gorgonzolapannacotta på mörk tallrik" },
];

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const hero = useTranslations("Hero");
  const services = useTranslations("Services");
  const about = useTranslations("About");
  const galleryT = useTranslations("Gallery");
  const contact = useTranslations("Contact");

  const amount = new Intl.NumberFormat(locale === "sv" ? "sv-SE" : "en-GB", {
    style: "currency",
    currency: "SEK",
    maximumFractionDigits: 0,
  }).format(site.minimumOrderSek);

  const serviceCards = ["home", "office", "other"] as const;

  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        {/* Hero: det första besökaren ser */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brass">
              {hero("eyebrow")}
            </p>
            <h1 className="font-serif text-5xl leading-tight text-forest md:text-6xl">
              {hero("title")}
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed">{hero("lead")}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#kontakt"
                className="rounded-full bg-forest px-6 py-3 font-medium text-linen hover:bg-forest-dark"
              >
                {hero("cta")}
              </a>
              <a
                href="#tjanster"
                className="rounded-full border border-forest px-6 py-3 font-medium text-forest hover:bg-forest/5"
              >
                {hero("secondary")}
              </a>
            </div>
          </div>
          <figure className="relative aspect-[4/5] overflow-hidden rounded-card shadow-card">
            <Image
              src="/images/hero.jpg"
              alt="Råbiff med dragonmajonnäs och picklade korianderfrön på en svart tallrik"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </figure>
        </section>

        {/* Tjänster */}
        <section id="tjanster" className="scroll-mt-20 bg-linen-dark/60 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-serif text-4xl text-forest">{services("title")}</h2>
            <p className="mt-4 max-w-2xl text-lg">{services("lead")}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {serviceCards.map((key) => (
                <article key={key} className="rounded-card bg-linen p-8 shadow-card">
                  <h3 className="font-serif text-2xl text-forest">{services(`${key}.title`)}</h3>
                  <p className="mt-3 leading-relaxed">{services(`${key}.text`)}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-4 border-t border-brass/40 pt-8 md:flex-row md:justify-between">
              <div className="max-w-xl space-y-3">
                <p>
                  <span className="font-medium text-forest">{services("requirementsTitle")}: </span>
                  {services("requirements")}
                </p>
                <p>
                  <span className="font-medium text-forest">{services("areaTitle")}: </span>
                  {services("area")}
                </p>
              </div>
              <p className="font-medium text-brass">{services("price", { amount })}</p>
            </div>
          </div>
        </section>

        {/* Om mig */}
        <section id="om-mig" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-6 py-20 md:grid-cols-2">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-card">
              <Image
                src="/images/jannis.jpg"
                alt={about("imageAlt")}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm italic text-charcoal/60">{about("photoCredit")}</figcaption>
          </figure>
          <div>
            <h2 className="font-serif text-4xl text-forest">{about("title")}</h2>
            <p className="mt-6 text-lg leading-relaxed">{about("text1")}</p>
            <p className="mt-4 text-lg leading-relaxed">{about("text2")}</p>
            <p className="mt-4 text-lg leading-relaxed">{about("text3")}</p>
          </div>
        </section>

        {/* Galleri */}
        <section id="galleri" className="scroll-mt-20 bg-forest py-20 text-linen">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-serif text-4xl">{galleryT("title")}</h2>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {gallery.map((img) => (
                <figure key={img.src} className="relative aspect-[4/5] overflow-hidden rounded-card">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </figure>
              ))}
            </div>
            <p className="mt-6 text-sm italic text-linen/70">{galleryT("credit")}</p>
          </div>
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-20 text-center">
          <h2 className="font-serif text-4xl text-forest">{contact("title")}</h2>
          <p className="mt-4 text-lg">{contact("lead")}</p>
          <div className="mt-8 space-y-2">
            {site.email && (
              <p>
                {contact("email")}:{" "}
                <a className="text-forest underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            )}
            {site.phone && (
              <p>
                {contact("phone")}:{" "}
                <a className="text-forest underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  {site.phone}
                </a>
              </p>
            )}
            <p className="text-sm text-charcoal/60">{contact("soon")}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
