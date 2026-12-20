"use client";

// Bildspel i sidled: svep med fingret på mobilen, dra med musen eller scrolla
// i sidled med styrplattan på datorn. Pilknapparna flyttar en bild i taget.
//
// Tekniken: en vanlig rad som går att scrolla i sidled (overflow-x) med
// "scroll snap", som gör att raden alltid stannar med en bild precis i kanten.
// Det är webbläsarens egen scroll, så svep på mobilen känns naturligt.

import Image from "next/image";
import { type ReactNode, useRef } from "react";

type Item = { src: string; alt: string };

type Props = {
  items: Item[];
  /** Rubriken, som hamnar till vänster om pilarna. */
  heading: ReactNode;
  prevLabel: string;
  nextLabel: string;
};

export function GallerySlider({ items, heading, prevLabel, nextLabel }: Props) {
  const track = useRef<HTMLUListElement>(null);
  // Håller koll på ett pågående musdrag.
  const drag = useRef<{ x: number; left: number } | null>(null);

  // Flytta en bildbredd (bild + mellanrum) åt vänster (-1) eller höger (1).
  function step(dir: -1 | 1) {
    const el = track.current;
    const first = el?.querySelector("li");
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (first.getBoundingClientRect().width + gap), behavior: "smooth" });
  }

  // Musdrag på datorn. Touch och styrplatta sköter webbläsaren själv.
  function onPointerDown(e: React.PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft };
    // Stäng av snäppet medan man drar, annars hackar det.
    track.current.style.scrollSnapType = "none";
    track.current.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLUListElement>) {
    const d = drag.current;
    if (!d || !track.current) return;
    track.current.scrollLeft = d.left - (e.clientX - d.x);
  }

  function onPointerUp() {
    const el = track.current;
    if (!drag.current || !el) return;
    drag.current = null;
    // Slå på snäppet igen så att raden glider till närmaste bild.
    el.style.scrollSnapType = "";
  }

  const arrow =
    "inline-flex h-11 w-11 items-center justify-center rounded-card border border-primary/40 text-primary transition hover:bg-primary hover:text-surface";

  return (
    <div>
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-6 pb-10">
        {heading}
        <div className="flex shrink-0 gap-3">
          <button type="button" className={arrow} aria-label={prevLabel} onClick={() => step(-1)}>
            <span aria-hidden>←</span>
          </button>
          <button type="button" className={arrow} aria-label={nextLabel} onClick={() => step(1)}>
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
      {/* Raden börjar i linje med sidans rutnät till vänster och fortsätter ut till skärmkanten till höger,
          så att man ser att det finns fler bilder. */}
      <ul
        ref={track}
        className="flex cursor-grab snap-x snap-mandatory gap-8 overflow-x-auto overscroll-x-contain pb-4 pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pr-6 scroll-pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {items.map((g) => (
          <li key={g.src} className="w-[75%] shrink-0 snap-start sm:w-[45%] md:w-[21.5rem]">
            <figure className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface-dark">
              <Image
                src={g.src}
                alt={g.alt}
                fill
                // Ladda alla bilder direkt, så att de redan finns där när man sveper.
                loading="eager"
                draggable={false}
                sizes="(min-width: 768px) 344px, (min-width: 640px) 45vw, 75vw"
                className="pointer-events-none object-cover"
              />
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
