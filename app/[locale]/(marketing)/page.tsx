import Image from "next/image";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

type Course = { name: string; desc: string; wine: string };
type Step = { title: string; text: string };
type Faq = { q: string; a: string };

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
  const process = useTranslations("Process");
  const practical = useTranslations("Practical");
  const faq = useTranslations("Faq");
  const more = useTranslations("More");
  const img = useTranslations("Images");
  const meta = useTranslations("Meta");

  const courses = menu.raw("courses") as Course[];
  const steps = process.raw("steps") as Step[];
  const faqs = faq.raw("items") as Faq[];
  const bakingAlts = more.raw("bakingImageAlt") as string[];
  const triptychAlts = about.raw("triptychAlt") as string[];
  const triptych = [
    "/images/jannis-portratt.jpg",
    "/images/jannis-spetskal.jpg",
    "/images/jannis-spetskal-kind.jpg",
  ];
  const bakingImages = [
    "/images/bakelse-bulle.jpg",
    "/images/bakelse-kronartskocka.jpg",
    "/images/bakelse-munk.jpg",
    "/images/bakelse-fylld.jpg",
    "/images/bakelse-tartbit.jpg",
  ];

  const serviceCards = [
    { key: "home", src: "/images/ballotine-vin.jpg" },
    { key: "office", src: "/images/fikabord.jpg" },
    { key: "other", src: "/images/filopaj.jpg" },
  ] as const;

  // Alla sektioner använder samma 12-kolumnersgrid, så att kanter och bilder linjerar.
  const container = "mx-auto max-w-6xl px-6";
  const grid = "grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-12";
  const button =
    "inline-flex items-center justify-center rounded-card px-7 py-3.5 font-semibold transition";

  return (
    <>
      <JsonLd locale={locale} description={meta("description")} faqs={faqs} />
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
              <p className="mt-8 max-w-prose text-lg leading-relaxed text-surface/85">
                {hero("lead")}
              </p>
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
                  src="/images/jannis.jpg"
                  alt={about("imageAlt")}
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
          <Reveal className={container}>
            <p className="py-12 text-center font-display text-4xl italic text-primary md:text-5xl">
              {statement("text")}
            </p>
          </Reveal>
        </section>

        {/* Tjänster */}
        <section id="tjanster" className="scroll-mt-20 py-24">
          <div className={`${container} ${grid}`}>
            <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent-dark md:col-span-12">
              {services("eyebrow")}
            </p>
            {serviceCards.map(({ key, src }, i) => (
              <article key={key} className="flex flex-col md:col-span-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                  <Image
                    src={src}
                    alt={img(key)}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {/* Bilden syns direkt; bara texten glider fram, kort för kort. */}
                <Reveal delay={i * 0.12}>
                  {key === "other" ? (
                    <h3 className="mt-6 font-display text-2xl font-semibold text-primary">
                      {services(`${key}.title`)}
                    </h3>
                  ) : (
                    <h2 className="mt-6 font-display text-2xl font-semibold text-primary">
                      {services(`${key}.title`)}
                    </h2>
                  )}
                  <p className="mt-3 leading-relaxed">{services(`${key}.text`)}</p>
                  <p className="mt-3 leading-relaxed">{services(`${key}.text2`)}</p>
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        {/* Om mig: rubrik, triptyk med tre porträtt, och texten under i två kolumner */}
        <section id="om-mig" className="scroll-mt-20 bg-surface-dark/60 py-24">
          <div className={`${container} ${grid}`}>
            <h2 className="text-center font-display text-4xl font-semibold text-primary md:col-span-12 md:text-5xl">
              {about("title")}
            </h2>
            <figure className="md:col-span-12">
              <div className="grid grid-cols-3 gap-2 md:gap-4">
                {triptych.map((src, i) => (
                  <div key={src} className="relative aspect-[2/3] overflow-hidden rounded-card">
                    <Image src={src} alt={triptychAlts[i]} fill sizes="33vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <figcaption className="mt-2 text-xs italic text-ink/60">{about("photoCredit")}</figcaption>
            </figure>
            <Reveal className="md:col-span-6">
              <p className="text-lg leading-relaxed">{about("text")}</p>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-6">
              <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">
                {about("foodTitle")}
              </h2>
              <p className="mt-6 text-lg leading-relaxed">{about("food1")}</p>
              <blockquote className="my-12 text-center">
                <span aria-hidden className="mx-auto mb-6 block h-px w-16 bg-accent" />
                <p className="font-display text-3xl italic leading-snug text-primary md:text-4xl">
                  &ldquo;{about("quote")}&rdquo;
                </p>
              </blockquote>
              <p className="text-lg leading-relaxed">{about("food2")}</p>
            </Reveal>
          </div>
        </section>

        {/* Exempelmeny: kompakt, så att hela menyn ryms på en skärm på dator */}
        <section id="meny" className="scroll-mt-20 bg-primary py-16 text-surface">
          <div className={`${container} ${grid} items-center`}>
            <figure className="md:col-span-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-card">
                <Image
                  src="/images/parfait-bord.jpg"
                  alt={menu("imageAlt")}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <Reveal className="md:col-span-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {menu("eyebrow")}
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">{menu("title")}</h2>
              <p className="mt-4 max-w-prose text-lg text-surface/90">{menu("lead")}</p>
              <ol className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {courses.map((c) => (
                  <li key={c.name} className="border-t border-surface/15 pt-4">
                    <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                    {c.desc && <p className="mt-1 text-base leading-snug text-surface/90">{c.desc}</p>}
                    {c.wine && <p className="mt-1.5 text-sm italic text-accent-light">{c.wine}</p>}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Så går det till: fyra steg i fyra lika breda kolumner */}
        <section id="sa-gar-det-till" className="scroll-mt-20 py-24">
          <div className={`${container} ${grid}`}>
            <h2 className="text-center font-display text-4xl font-semibold text-primary md:col-span-12 md:text-5xl">
              {process("title")}
            </h2>
            <ol className="grid grid-cols-1 gap-8 md:col-span-12 md:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.title} className="border-t-2 border-primary pt-6">
                  <span className="font-display text-5xl text-accent-dark">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-primary">{step.title}</h3>
                  <p className="mt-2 leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="font-semibold text-primary md:col-span-12">{process("booking")}</p>
          </div>
        </section>

        {/* Praktiskt: kök, pris och område i tre kolumner */}
        <section className="bg-surface-dark/60 py-24">
          <div className={`${container} ${grid}`}>
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-semibold text-primary">
                {practical("kitchenTitle")}
              </h2>
              <ul className="mt-4 space-y-2 leading-relaxed">
                <li>
                  <span className="font-semibold text-primary">{practical("mustLabel")}</span>{" "}
                  {practical("must")}
                </li>
                <li>
                  <span className="font-semibold text-primary">{practical("niceLabel")}</span>{" "}
                  {practical("nice")}
                </li>
              </ul>
              <p className="mt-4 leading-relaxed">{practical("kitchenNote")}</p>
            </div>
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-semibold text-primary">
                {practical("priceTitle")}
              </h2>
              <p className="mt-4 leading-relaxed">{practical("price")}</p>
            </div>
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-semibold text-primary">
                {practical("areaTitle")}
              </h2>
              <p className="mt-4 leading-relaxed">{practical("area")}</p>
            </div>
          </div>
        </section>

        {/* Galleri: lika stora rutor i samma grid */}
        <section id="galleri" className="scroll-mt-20 py-24">
          <div className={`${container} ${grid}`}>
            <h2 className="text-center font-display text-4xl font-semibold text-primary md:col-span-12 md:text-5xl">
              {galleryT("title")}
            </h2>
            <div className="grid grid-cols-2 gap-8 md:col-span-12 md:grid-cols-4">
              {gallery.map((g) => (
                <figure key={g.src} className="relative aspect-[4/5] overflow-hidden rounded-card">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
            <p className="-mt-6 text-xs italic text-ink/60 md:col-span-12">{galleryT("credit")}</p>
          </div>
        </section>

        {/* Vanliga frågor: <details> öppnas och stängs utan JavaScript */}
        <section id="fragor" className="scroll-mt-20 border-t border-primary/15 py-24">
          <div className={`${container} ${grid}`}>
            <h2 className="text-center font-display text-4xl font-semibold text-primary md:col-span-12 md:text-5xl">
              {faq("title")}
            </h2>
            <div className="divide-y divide-primary/15 border-y border-primary/15 md:col-span-8 md:col-start-3">
              {faqs.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold text-primary">
                    <h3>{item.q}</h3>
                    <span aria-hidden className="text-2xl leading-none text-accent-dark group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="scroll-mt-20 border-t border-primary/15 py-24">
          <div className={`${container} ${grid}`}>
            <Reveal className="text-center md:col-span-12">
              <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
                {contact("title")}
              </h2>
              <p className="mx-auto mt-5 max-w-prose text-lg">{contact("lead")}</p>
            </Reveal>
            <div className="flex flex-col gap-3 text-lg font-semibold text-primary items-center md:col-span-12">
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
              <p className="text-xs font-normal italic text-ink/60">{contact("credits")}</p>
            </div>
          </div>
        </section>
        {/* Mer än middagar: hembakat och magasinsarbete, två lika breda kolumner */}
        <section className="border-t border-primary/15 py-24">
          <div className={`${container} ${grid}`}>
            <Reveal className="md:col-span-12">
              <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent-dark">
                {more("eyebrow")}
              </p>
            </Reveal>
            {/* Hembakat: fem bilder i en rad, texten under */}
            <div className="grid grid-cols-2 gap-4 md:col-span-12 md:grid-cols-5">
              {bakingImages.map((src, i) => (
                <div key={src} className="relative aspect-[4/5] overflow-hidden rounded-card">
                  <Image
                    src={src}
                    alt={bakingAlts[i]}
                    fill
                    sizes="(min-width: 768px) 20vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="-mt-8 text-xs italic text-ink/60 md:col-span-12">{more("credit")}</p>
            <Reveal className="mx-auto max-w-xl text-center md:col-span-12">
              <h2 className="font-display text-2xl font-semibold text-primary">{more("bakingTitle")}</h2>
              <p className="mt-3 leading-relaxed">{more("baking")}</p>
              <p className="mt-3 leading-relaxed">{more("baking2")}</p>
            </Reveal>

            {/* Magasin: bild och text bredvid varandra */}
            <figure className="md:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                <Image
                  src="/images/pannacotta-fonster.jpg"
                  alt={more("pressImageAlt")}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-xs italic text-ink/60">{more("credit")}</figcaption>
            </figure>
            <Reveal className="self-center md:col-span-6">
              <h2 className="font-display text-2xl font-semibold text-primary">{more("pressTitle")}</h2>
              <p className="mt-3 leading-relaxed">{more("press")}</p>
              <p className="mt-3 leading-relaxed">{more("press2")}</p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
