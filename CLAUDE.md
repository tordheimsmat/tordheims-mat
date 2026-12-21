# Tordheims Mat

Webbplattform för Jannis Tordheims privatkock- och cateringverksamhet, riktad främst mot företag.

@AGENTS.md

## Om ägaren
Jannis är nybörjare och lär sig koda. Förklara vad du gör och varför, på svenska och med enkla ord.
Definiera tekniska termer första gången de används. Arbeta i små steg med en pull request per steg.

## Stack
- Next.js 16 (App Router) + TypeScript strict, npm. OBS: i Next 16 heter middleware `proxy.ts`.
- Tailwind CSS v4. Alla designvärden (färger, typsnitt, rundningar, skuggor) finns ENDAST i `app/globals.css` under `@theme`.
- next-intl: svenska på URL:er utan prefix, engelska under `/en`. Texter i `messages/sv.json` och `messages/en.json`.
- Supabase (projekt "Tordheims Mat", eu-west-1) – kopplas in i steg 2.
- Vercel (region arn1), automatisk deploy vid push till main.

## Kör projektet
```
npm install
npm run dev         # utvecklingsserver på http://localhost:3000
npm run typecheck   # typkontroll
npm run lint        # kodstil
npm run build       # produktionsbygge (kontrollerar även att sv/en har samma nycklar)
```

## Regler
- Roller: admin (Jannis) och customer (företagskontakt).
- Publika sidor är statiska; inloggade delar (/admin, /portal) renderas på servern. Route groups `(marketing)` och `(internal)`.
- Row Level Security på varje icke-publik tabell; policies via SECURITY DEFINER-hjälpfunktioner i ett privat schema.
  Varje server action kontrollerar behörighet (requireAdmin(), requireCustomer()). Att dölja något i UI är aldrig säkerhet.
- Alla ändringar av data via server actions + zod, med enhetligt `{ status, message }`-svar. Publika formulär har rate limiting och honeypot.
- Alla schemaändringar som tidsstämplade migrationer i `supabase/migrations/`.
- E-post via en enda `sendEmail()` i `lib/email.ts`; logga i stället för att krascha om den inte är konfigurerad.
- Företagsuppgifter (namn, kontakt) finns bara i `lib/site.ts`.
- Inga hemligheter i Git; håll `.env.example` uppdaterad.
- Ton: all text i jag-form, aldrig "vi" (Jannis arbetar ensam).
- Matbilder: ange alltid "Foto: Jannis Tordheim". Alla porträtt av Jannis (jannis*.jpg): "Foto: Amanda Lindgren". Inga lånade bilder eller illustrationer från nätet.

## Samma utseende på alla skärmar (Jannis, 2026-12-21)
- Sidan ska se likadan ut på mobil, surfplatta och dator: samma ordning, samma bildproportioner, samma stil.
  På smala skärmar får kolumner läggas under varandra, men i samma ordning. Bildrader (triptyken, bakelserna) behåller sin rad.
- Inget får hoppa när sidan laddar: bilder har alltid fast format (aspect-ratio), typsnitt via next/font.
- Före varje publicering: skärmdumpar i 390 px (mobil), 820 px (surfplatta) och 1280 px (dator).

## Kvalitetskrav
typecheck, lint och build måste passera före varje merge. Beslut dokumenteras daterade i `docs/decisions.md`.
