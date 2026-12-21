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

## 2026-12-20
- **Animationer:** Motion (motion.dev) för diskreta in-toningar på startsidan. Bara text animeras: rubriker och textblock tonar in och glider upp ca 28 px en gång när de syns, tjänstekortens texter en i taget. Bilder visas alltid direkt (Jannis 2026-12-20: in-toning av bilder såg ut som långsam laddning). Ingen skalning, inga överlapp, inget som ändrar rutnätet. Besökare med "Minska rörelse" påslaget får bara en ton-in utan förflyttning.
- **Svep-galleri provat och borttaget (2026-12-20):** Jannis föredrog vanligt rutnät med bilder som syns direkt och bara text som animeras.
- **Nya typsnitt (2026-12-20):** Playfair Display + Inter byttes ut eftersom de känns typiska för AI-byggda sajter. Fem kombinationer visades, Jannis valde Gloock (rubriker) + Hanken Grotesk (brödtext och knappar). Gloock har bara en vikt och ingen kursiv, så webbläsarens låtsas-fetstil är avstängd på rubrikerna.

## 2026-12-21
- **Galleri med ramar och storbild:** inspirerat av en "3D-galleri"-reel som Jannis skickade. Rutnätet behålls (lika stora rutor, bilderna syns direkt), men varje bild har en vit passepartout-kant, lutar lätt i 3D (max 6°) när man pekar med musen och visar "Visa bild". Klick öppnar en lightbox med titel, räknare (01 / 08), pilar, kryss och suddig bakgrund; bilden flyger från sin ruta till mitten i stället för att tonas in. Esc stänger, piltangenterna bläddrar. Titlar och alt-texter ligger i `messages/*.json` (Gallery.items). Den svävande 3D-raden i sidled från reelen byggdes inte eftersom svepgalleriet valdes bort 2026-12-20.
