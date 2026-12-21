import { site } from "@/lib/site";

type Faq = { q: string; a: string };

// Strukturerad data (JSON-LD): osynlig text som berättar för Google
// vad sidan handlar om, t.ex. att detta är en kock i Stockholm och
// vilka frågor och svar som finns på sidan.
export function JsonLd({
  locale,
  description,
  faqs,
}: {
  locale: string;
  description: string;
  faqs: Faq[];
}) {
  const url = locale === "sv" ? site.url : `${site.url}/${locale}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FoodEstablishment",
        "@id": `${site.url}/#business`,
        name: site.name,
        description,
        url,
        image: `${site.url}/images/ballotine.jpg`,
        email: site.email,
        telephone: site.phone,
        founder: { "@type": "Person", name: site.owner },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressCountry: "SE",
        },
        areaServed: [
          { "@type": "City", name: site.city },
          { "@type": "Country", name: "Sverige" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Byter ut "<" så att texten aldrig kan tolkas som HTML-kod.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
