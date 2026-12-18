import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

type Course = { name: string; desc: string; wine: string };

// Galleriet: blandade format ger ett mer levande, magasinsaktigt intryck.
const gallery = [
  { src: "/images/kolsvart.jpg", alt: "Kolsvart rätt med bränd kål på en rostbrun tallrik", w: 1205, h: 1600 },
  { src: "/images/rabiff-vit.jpg", alt: "Råbiff med dragonmajonnäs på vit tallrik", w: 1280, h: 1600 },
  { src: "/images/gnudi.jpg", alt: "Ricottagnudi i koleldad tomatbuljong", w: 921, h: 1152 },
  { src: "/images/parfait.jpg", alt: "Äppel- och kumminparfait med mandelkaka", w: 922, h: 1152 },
  { src: "/images/pannacotta-vin.jpg", alt: "Gorgonzolapannacotta med päron och ett glas sött vin", w: 864, h: 1152 },
  { src: "/images/gnudi-bord.jpg", alt: "Ricottagnudi med ett glas rött vin på ett träbord", w: 921, h: 1152 },
  { src: "/images/ballotine.jpg", alt: "Kycklingballotine på mörk tallrik", w: 921, h: 1152 },
  { src: "/images/pannacotta.jpg", alt: "Gorgonzolapannacotta på mörk tallrik", w: 864, h: 1152 },
];

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const hero = useTranslations("Hero");
  const statement = useTranslations("Statement");
  const services = useTranslations("Services");
  const about = useTranslations("About");
  const menu = useTranslations("Menu");
  const galleryT = useTranslations("Gallery");
  const contact = useTranslations("Contact");
  const img = useTranslations("Images");

  const courses = menu.raw("courses") as Course[];

  const amount = new Intl.NumberFormat(locale === "sv" ? "sv-SE" : "en-GB", {
    style: "currency",
    currency: "SEK",
    maximumFractionDigits: 0,
  }).format(site.minimumOrderSek);

  const serviceCards = [
    { key: "home", src: "/images/ballotine-vin.jpg" },
    { key: "office", src: "/images/fikabord.jpg" },
    { key: "other", src: "/images/filopaj.jpg" },
  ] as const;

  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        {/* Hero: personlig, med Jannis själv i bild */}
        <section className="overflow-hidden bg-primary text-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {hero("eyebrow")}
              </p>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
                {hero("title")}
              </h1>
              <p className="mt-8 max-w-prose text-lg leading-relaxed text-surface/85">
                {hero("lead")}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#kontakt"
                  className="rounded-full bg-accent px-7 py-3.5 font-semibold text-ink hover:brightness-110"
                >
                  {hero("cta")}
                </a>
                <a
                  href="#meny"
                  className="rounded-full border border-surface/60 px-7 py-3.5 font-semibold text-surface hover:bg-surface/10"
                >
                  {menu("eyebrow")}
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md md:max-w-none">
              <figure className="md:ml-12">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-card">
                  <Image
                    src="/images/jannis-portratt.jpg"
                    alt={img("heroPortrait")}
                    fill
                    priority
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-right text-xs italic text-surface/60">
                  {about("photoCredit")}
                </figcaption>
              </figure>
              <figure className="absolute bottom-0 -left-4 aspect-square w-40 overflow-hidden rounded-card border-4 border-primary shadow-card md:-left-6 md:w-56">
                <Image
                  src="/images/hero.jpg"
                  alt={img("heroDish")}
                  fill
                  sizes="(min-width: 768px) 15rem, 10rem"
                  className="object-cover"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* Jannis egna ord om sin smakprofil, som ett typografiskt band */}
        <section className="bg-accent py-10 text-primary">
          <p className="mx-auto max-w-6xl px-6 text-center font-display text-4xl italic md:text-6xl">
            {statement("text")}
          </p>
        </section>

        {/* Tjänster med bild på varje kort */}
        <section id="tjanster" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
              {services("title")}
            </h2>
            <p className="mt-4 max-w-2xl text-lg">{services("lead")}</p>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {serviceCards.map(({ key, src }) => (
                <article key={key} className="group overflow-hidden rounded-card bg-surface-dark/60 shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={src}
                      alt={img(key)}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-2xl font-semibold text-primary">
                      {services(`${key}.title`)}
                    </h3>
                    <p className="mt-3 leading-relaxed">{services(`${key}.text`)}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-12 grid gap-6 border-t border-primary/20 pt-8 md:grid-cols-[2fr_1fr]">
              <div className="space-y-3">
                <p>
                  <span className="font-semibold text-primary">{services("requirementsTitle")}: </span>
                  {services("requirements")}
                </p>
                <p>
                  <span className="font-semibold text-primary">{services("areaTitle")}: </span>
                  {services("area")}
                </p>
              </div>
              <p className="font-display text-xl font-semibold text-accent-dark md:text-right">
                {services("price", { amount })}
              </p>
            </div>
          </div>
        </section>

        {/* Om mig */}
        <section id="om-mig" className="scroll-mt-20 bg-surface-dark/60 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
            <div className="relative">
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
                <figcaption className="mt-2 text-sm italic text-ink/60">{about("photoCredit")}</figcaption>
              </figure>
              <figure className="absolute -right-4 -bottom-10 hidden aspect-[4/5] w-44 overflow-hidden rounded-card border-4 border-surface shadow-card md:block lg:-right-10 lg:w-52">
                <Image
                  src="/images/jannis-spetskal.jpg"
                  alt={img("aboutPlayful")}
                  fill
                  sizes="13rem"
                  className="object-cover"
                />
              </figure>
            </div>
            <div>
              <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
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
              <p className="text-lg leading-relaxed">{about("text3")}</p>
            </div>
          </div>
        </section>

        {/* Exempelmeny: konkret innehåll i stället för allmänna ord */}
        <section id="meny" className="scroll-mt-20 bg-primary py-24 text-surface">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1fr_1.3fr]">
            <figure className="relative mx-auto aspect-[4/5] w-full max-w-sm self-start overflow-hidden rounded-card shadow-card md:sticky md:top-24">
              <Image
                src="/images/parfait-bord.jpg"
                alt={menu("imageAlt")}
                fill
                sizes="(min-width: 768px) 35vw, 100vw"
                className="object-cover"
              />
            </figure>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {menu("eyebrow")}
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">{menu("title")}</h2>
              <p className="mt-5 max-w-prose text-lg text-surface/80">{menu("lead")}</p>
              <ol className="mt-12 divide-y divide-surface/15 border-y border-surface/15">
                {courses.map((c, i) => (
                  <li key={c.name} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                    <span className="font-display text-2xl italic text-accent">
                      {String(i).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                      <p className="mt-1 text-surface/80">{c.desc}</p>
                      {c.wine && <p className="mt-2 text-sm italic text-accent">{c.wine}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Galleri i murverk (masonry) så att bildernas olika format får plats */}
        <section id="galleri" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
              {galleryT("title")}
            </h2>
            <div className="mt-12 columns-2 gap-4 md:columns-3">
              {gallery.map((g) => (
                <figure key={g.src} className="mb-4 break-inside-avoid overflow-hidden rounded-card">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={g.w}
                    height={g.h}
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full transition duration-700 hover:scale-105"
                  />
                </figure>
              ))}
            </div>
            <p className="mt-4 text-sm italic text-ink/60">{galleryT("credit")}</p>
          </div>
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="scroll-mt-20 bg-accent py-24 text-primary">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="font-display text-5xl font-semibold md:text-6xl">{contact("title")}</h2>
            <p className="mt-5 text-lg">{contact("lead")}</p>
            <div className="mt-10 flex flex-col items-center gap-3 text-lg font-semibold sm:flex-row sm:justify-center sm:gap-8">
              {site.email && (
                <a className="underline decoration-2 underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              )}
              {site.phone && (
                <a
                  className="underline decoration-2 underline-offset-4"
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                >
                  {site.phone}
                </a>
              )}
            </div>
            <p className="mt-8 text-sm text-primary/70">{contact("soon")}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
