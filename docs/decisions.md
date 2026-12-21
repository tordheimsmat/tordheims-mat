# Beslut

## 2026-12-18
- **Namn:** Tordheims Mat. Ingen logga ännu; namnet sätts i serif-typsnitt som ordmärke.
- **Färger:** "Kol & rost" – nästan svart #161616, benvit #F3F0EA, rostaccent #C0633A. Valdes kväll 2026-12-18 efter "Nordisk skog" och "Aubergine & citron"; bilderna står för färgen.
- **Typsnitt:** Playfair Display (rubriker) och Inter (brödtext, underrubriker och knappar), via next/font. Ändrat 2026-12-18 på Jannis begäran; League Spartan var alternativet.
- **Tjänster:** Middag hemma hos er, Event på kontoret, samt övriga förfrågningar. Pris efter förfrågan.
- **Språk:** svenska på `/` (ingen automatisk språkväxling efter webbläsaren), engelska på `/en`.
- **Next.js 16:** middleware heter nu `proxy.ts`. Cache Components är påslaget.
- **Bilder:** från receptserien "Fine wining på kontoret", foto Jannis Tordheim.
- **Porträtt:** jannis.jpg i "Om mig", foto Amanda Lindgren (anges under bilden).
- **Område:** Stockholm med omnejd, även resten av landet. Resa och övernattning betalas av kunden vid längre avstånd.
- **Ton:** all text i jag-form ("jag"), aldrig "vi". Jannis är ensam hantverkaren bakom maten, inget team.
- **Citat:** "Smakfulla minnen är hållbara minnen." lyfts ur brödtexten som magasinscitat (stora citattecken, kursiv).
- **Rikare sida (kväll 2026-12-18):** Jannis tyckte sidan såg för fattig och AI-genererad ut. Nu: personligt porträtt i heron, citronband med "Sweet, savory, tangy, hearty.", tjänstekort med bild, exempelmeny med viner, galleri i murverk och kontakt på citronbotten.
- **Bildrättigheter:** all mat är fotad av Jannis, alla porträtt av Amanda Lindgren. Det lånade menykortet togs bort (upphovsrätt).
- **Pris:** inget minimibelopp och ingen maxgräns för gäster på sidan (ändrat kväll 2026-12-18). Förfrågningar styr tills vidare; färdiga menypaket kan komma senare.
- **Stramare layout (kväll 2026-12-18):** inga överlappande bilder, nästan raka hörn (2px), inga skuggor, allt i en 12-kolumnersgrid, galleri med lika stora rutor. Statement på svenska: "Sött. Salt. Syrligt. Mustigt."
- **Inte grekisk mat (2026-12-20):** Jannis lagar skandinaviskt med influenser, inte grekisk mat. Heron och metabeskrivningen leder med skandinavisk matlagning; pappans grekiska bakgrund nämns bara i "Om mig".

## 2026-12-20: Startsidans SEO-text inlagd
Texten från dokumentet "Startsidan: färdig text (svenska)" ligger nu på startsidan, med H1 "Privat kock i Stockholm",
nya avsnitt (Så går det till, kök, pris, område, Vanliga frågor) och ny sidtitel och metabeskrivning.
Avvikelser: inget "vi" (jag-form), Medelhavet nämns bara i brödtexten och inte i rubriker eller metabeskrivning
(Jannis lagar inte grekisk mat), och länkar till sidor som inte finns än är utelämnade.

## 2026-12-20
- **Animationer:** Motion (motion.dev) för diskreta in-toningar på startsidan. Bara text animeras: rubriker och textblock tonar in och glider upp ca 28 px en gång när de syns, tjänstekortens texter en i taget. Bilder visas alltid direkt (Jannis 2026-12-20: in-toning av bilder såg ut som långsam laddning). Ingen skalning, inga överlapp, inget som ändrar rutnätet. Besökare med "Minska rörelse" påslaget får bara en ton-in utan förflyttning.
- **Svep-galleri provat och borttaget (2026-12-20):** Jannis föredrog vanligt rutnät med bilder som syns direkt och bara text som animeras.
- **Nya typsnitt (2026-12-20):** Playfair Display + Inter byttes ut eftersom de känns typiska för AI-byggda sajter. Fem kombinationer visades, Jannis valde Gloock (rubriker) + Hanken Grotesk (brödtext och knappar). Gloock har bara en vikt och ingen kursiv, så webbläsarens låtsas-fetstil är avstängd på rubrikerna.

## 2026-12-21 – Teknisk SEO utan kostnad
- Sajten ligger kvar på tordheims-mat.vercel.app (ingen egen domän nu). Adressen finns bara i `lib/site.ts` (`site.url`) så den är lätt att byta senare.
- Lagt till sajtkarta (`app/sitemap.ts`), robots.txt (`app/robots.ts`), canonical + hreflang (sv/en) och delningsbild (Open Graph) i layouten.
- Strukturerad data (JSON-LD) på startsidan: företaget (kock i Stockholm, hela Sverige) och FAQ. Org.nr visas aldrig.
