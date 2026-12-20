import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

type Course = { name: string; desc: string; wine: string };

// Galleriet: åtta bilder i lika stora rutor.
const gallery = [
  { src: "/images/kolsvart.jpg", alt: "Kolsvart rätt med bränd kål på en rostbrun tallrik" },
  { src: "/images/rabiff-vit.jpg", alt: "Råbiff med dragonmajonnäs på vit tallrik" },
  { src: "/images/gnudi.jpg", alt: "Ricottagnudi i koleldad tomatbuljong" },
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
  const statement = useTranslations("Statement");
  const services = useTranslations("Services");
  const about = useTranslations("About");
  const menu = useTranslations("Menu");
  const galleryT = useTranslations("Gallery");
  const contact = useTranslations("Contact");
  const img = useTranslations("Images");

  const courses = menu.raw("courses") as Course[];

  const serviceCards = [
    { key: "home", src: "/images/ballotine-vin.jpg" },
    { key: "office", src: "/images/fikabord.jpg" },
    { key: "other", src: "/images/filopaj.jpg" },
  ] as const;

  // Alla sektioner använder samma 12-kolumnersgrid, så att kanter och bilder linjerar.
  const container = "mx-auto max-w-6xl px-6";
  const grid = "grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-12";
  const button = "inline-flex items-center justify-center rounded-card px-7 py-3.5 font-semibold transition";

  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="bg-primary text-surface">
          <div className={`${container} ${grid} items-center py-16 md:py-24`}>
            <Reveal onLoad className="md:col-span-6">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {hero("eyebrow")}
              </p>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] md:text-6xl">
                {hero("title")}
              </h1>
              <p className="mt-8 max-w-prose text-lg leading-relaxed text-surface/85">{hero("lead")}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#kontakt" className={`${button} bg-accent text-ink hover:brightness-110`}>
                  {hero("cta")}
                </a>
                <a
                  href="#meny"
                  className={`${button} border border-surface/60 text-surface hover:bg-surface/10`}
                >
                  {menu("eyebrow")}
                </a>
              </div>
            </Reveal>
            <figure className="md:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                <Image
                  src="/images/jannis-portratt.jpg"
                  alt={img("heroPortrait")}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs italic text-surface/60">{about("photoCredit")}</figcaption>
            </figure>
          </div>
        </section>

        {/* Jannis egna ord om sin smakprofil */}
        <section className="border-b border-primary/15">
          <Reveal y={0} className={container}>
            <p className="py-12 text-center font-display text-4xl italic text-primary md:text-5xl">
              {statement("text")}
            </p>
          </Reveal>
        </section>

        {/* Tjänster */}
        <section id="tjanster" className="scroll-mt-20 py-24">
          <div className={`${container} ${grid}`}>
            <Reveal className="md:col-span-12">
              <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
                {services("title")}
              </h2>
              <p className="mt-4 max-w-2xl text-lg">{services("lead")}</p>
            </Reveal>
            {serviceCards.map(({ key, src }, i) => (
              <Reveal key={key} delay={i * 0.1} className="md:col-span-4">
                <article className="flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                    <Image
                      src={src}
                      alt={img(key)}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-primary">
                    {services(`${key}.title`)}
                  </h3>
                  <p className="mt-3 leading-relaxed">{services(`${key}.text`)}</p>
                </article>
              </Reveal>
            ))}
            <div className="border-t border-primary/20 pt-8 md:col-span-8">
              <p>
                <span className="font-semibold text-primary">{services("requirementsTitle")}: </span>
                {services("requirements")}
              </p>
              <p className="mt-3">
                <span className="font-semibold text-primary">{services("areaTitle")}: </span>
                {services("area")}
              </p>
            </div>
            <p className="border-t border-primary/20 pt-8 font-display text-xl font-semibold text-primary md:col-span-4">
              {services("price")}
            </p>
          </div>
        </section>

        {/* Om mig */}
        <section id="om-mig" className="scroll-mt-20 bg-surface-dark/60 py-24">
          <div className={`${container} ${grid}`}>
            <Reveal y={0} className="md:col-span-6">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                  <Image
                    src="/images/jannis.jpg"
                    alt={about("imageAlt")}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs italic text-ink/60">{about("photoCredit")}</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-6">
              <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
                {about("title")}
              </h2>
              <p className="mt-6 text-lg leading-relaxed">{about("text1")}</p>
              <p className="mt-4 text-lg leading-relaxed">{about("text2")}</p>
              <blockquote className="my-10 border-l-2 border-accent pl-6">
                <p className="font-display text-3xl italic leading-snug text-primary md:text-4xl">
                  &ldquo;{about("quote")}&rdquo;
                </p>
              </blockquote>
              <p className="text-lg leading-relaxed">{about("text3")}</p>
            </Reveal>
          </div>
        </section>

        {/* Exempelmeny */}
        <section id="meny" className="scroll-mt-20 bg-primary py-24 text-surface">
          <div className={`${container} ${grid}`}>
            <figure className="md:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card md:sticky md:top-24">
                <Image
                  src="/images/parfait-bord.jpg"
                  alt={menu("imageAlt")}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <Reveal className="md:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {menu("eyebrow")}
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">{menu("title")}</h2>
              <p className="mt-5 max-w-prose text-lg text-surface/80">{menu("lead")}</p>
              <ol className="mt-10 divide-y divide-surface/15 border-y border-surface/15">
                {courses.map((c) => (
                  <li key={c.name} className="py-5">
                    <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                    <p className="mt-1 text-surface/80">{c.desc}</p>
                    {c.wine && <p className="mt-2 text-sm italic text-accent">{c.wine}</p>}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Galleri: lika stora rutor i samma grid */}
        <section id="galleri" className="scroll-mt-20 py-24">
          <div className={`${container} ${grid}`}>
            <Reveal className="md:col-span-12">
              <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
                {galleryT("title")}
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-8 md:col-span-12 md:grid-cols-4">
              {gallery.map((g, i) => (
                // Bilderna i varje rad tonar in en i taget, från vänster.
                <Reveal key={g.src} delay={(i % 4) * 0.08} y={12}>
                  <figure className="relative aspect-[4/5] overflow-hidden rounded-card">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </figure>
                </Reveal>
              ))}
            </div>
            <p className="-mt-6 text-xs italic text-ink/60 md:col-span-12">{galleryT("credit")}</p>
          </div>
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="scroll-mt-20 border-t border-primary/15 py-24">
          <div className={`${container} ${grid}`}>
            <Reveal className="md:col-span-6">
              <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
                {contact("title")}
              </h2>
              <p className="mt-5 max-w-prose text-lg">{contact("lead")}</p>
            </Reveal>
            <div className="flex flex-col gap-3 text-lg font-semibold text-primary md:col-span-6 md:items-end md:justify-end">
              {site.email && (
                <a className="underline decoration-1 underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              )}
              {site.phone && (
                <a
                  className="underline decoration-1 underline-offset-4"
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                >
                  {site.phone}
                </a>
              )}
              <p className="text-sm font-normal text-ink/60">{contact("soon")}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
