import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

const gallery = [
  {
    src: "/images/rabiff-vit.jpg",
    alt: "Råbiff med dragonmajonnäs på vit tallrik",
  },
  { src: "/images/gnudi.jpg", alt: "Ricottagnudi i koleldad tomatbuljong" },
  {
    src: "/images/ballotine-vin.jpg",
    alt: "Kycklingballotine med vin jaune-sås och ett glas vitt vin",
  },
  {
    src: "/images/parfait.jpg",
    alt: "Äppel- och kumminparfait med mandelkaka",
  },
  {
    src: "/images/pannacotta-vin.jpg",
    alt: "Gorgonzolapannacotta med päron och ett glas sött vin",
  },
  {
    src: "/images/gnudi-bord.jpg",
    alt: "Ricottagnudi med ett glas rött vin på ett träbord",
  },
  { src: "/images/ballotine.jpg", alt: "Kycklingballotine på mörk tallrik" },
  {
    src: "/images/pannacotta.jpg",
    alt: "Gorgonzolapannacotta på mörk tallrik",
  },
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
        <section className="bg-primary text-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                {hero("eyebrow")}
              </p>
              <h1 className="font-display text-5xl font-semibold leading-tight md:text-6xl">
                {hero("title")}
              </h1>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-surface/85">
                {hero("lead")}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#kontakt"
                  className="rounded-full bg-accent px-6 py-3 font-semibold text-ink hover:brightness-110"
                >
                  {hero("cta")}
                </a>
                <a
                  href="#tjanster"
                  className="rounded-full border border-surface/60 px-6 py-3 font-semibold text-surface hover:bg-surface/10"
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
          </div>
        </section>

        {/* Tjänster */}
        <section
          id="tjanster"
          className="scroll-mt-20 bg-surface-dark/60 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-4xl text-primary">
              {services("title")}
            </h2>
            <p className="mt-4 max-w-2xl text-lg">{services("lead")}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {serviceCards.map((key) => (
                <article
                  key={key}
                  className="rounded-card bg-surface p-8 shadow-card"
                >
                  <h3 className="font-display text-2xl text-primary">
                    {services(`${key}.title`)}
                  </h3>
                  <p className="mt-3 leading-relaxed">
                    {services(`${key}.text`)}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-4 border-t border-accent/40 pt-8 md:flex-row md:justify-between">
              <div className="max-w-xl space-y-3">
                <p>
                  <span className="font-medium text-primary">
                    {services("requirementsTitle")}:{" "}
                  </span>
                  {services("requirements")}
                </p>
                <p>
                  <span className="font-medium text-primary">
                    {services("areaTitle")}:{" "}
                  </span>
                  {services("area")}
                </p>
              </div>
              <p className="font-medium text-accent-dark">
                {services("price", { amount })}
              </p>
            </div>
          </div>
        </section>

        {/* Om mig */}
        <section
          id="om-mig"
          className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-6 py-20 md:grid-cols-2"
        >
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
            <figcaption className="mt-2 text-sm italic text-ink/60">
              {about("photoCredit")}
            </figcaption>
          </figure>
          <div>
            <h2 className="font-display text-4xl text-primary">
              {about("title")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed">{about("text1")}</p>
            <p className="mt-4 text-lg leading-relaxed">{about("text2")}</p>
            <blockquote className="relative my-10 pl-14">
              <span
                aria-hidden="true"
                className="absolute -top-6 left-0 font-display text-8xl leading-none text-accent"
              >
                &ldquo;
              </span>
              <p className="font-display text-3xl italic leading-snug text-primary md:text-4xl">
                {about("quote")}
              </p>
            </blockquote>
            <p className="mt-4 text-lg leading-relaxed">{about("text3")}</p>
          </div>
        </section>

        {/* Galleri */}
        <section
          id="galleri"
          className="scroll-mt-20 bg-primary py-20 text-surface"
        >
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-4xl">{galleryT("title")}</h2>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {gallery.map((img) => (
                <figure
                  key={img.src}
                  className="relative aspect-[4/5] overflow-hidden rounded-card"
                >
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
            <p className="mt-6 text-sm italic text-surface/70">
              {galleryT("credit")}
            </p>
          </div>
        </section>

        {/* Kontakt */}
        <section
          id="kontakt"
          className="mx-auto max-w-3xl scroll-mt-20 px-6 py-20 text-center"
        >
          <h2 className="font-display text-4xl text-primary">
            {contact("title")}
          </h2>
          <p className="mt-4 text-lg">{contact("lead")}</p>
          <div className="mt-8 space-y-2">
            {site.email && (
              <p>
                {contact("email")}:{" "}
                <a
                  className="text-primary underline"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </p>
            )}
            {site.phone && (
              <p>
                {contact("phone")}:{" "}
                <a
                  className="text-primary underline"
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                >
                  {site.phone}
                </a>
              </p>
            )}
            <p className="text-sm text-ink/60">{contact("soon")}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
