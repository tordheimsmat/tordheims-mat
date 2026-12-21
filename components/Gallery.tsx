"use client";

// Bildgalleri inspirerat av en "3D-galleri"-reel som Jannis skickade (2026-12-21).
// Vi tog med det som passar sajtens regler:
//   - bilderna har en vit kant runt sig (passepartout, som i en tavelram)
//   - när man pekar på en bild lutar den lite i 3D och "Visa bild" dyker upp
//   - klickar man öppnas bilden stort (en "lightbox") med titel, räknare,
//     pilar och kryss, och resten av sidan blir suddig bakom
// Bilderna syns alltid direkt: de tonas aldrig in, de flyttar sig bara.

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export type GalleryPhoto = { src: string; title: string; alt: string };

type Labels = {
  view: string;
  close: string;
  prev: string;
  next: string;
  /** Mall som "Bild {current} av {total}", läses upp av skärmläsare. */
  counter: string;
  credit: string;
};

// Samma mjuka kurva som i Reveal.tsx.
const ease = [0.22, 1, 0.36, 1] as const;
// En "fjäder" ger en naturlig rörelse: snabb i början, mjuk inbromsning.
const spring = { type: "spring", stiffness: 260, damping: 32 } as const;

// In- och uttoning för allt runt bilden (bakgrund, ram, knappar), men aldrig för bilden själv.
const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3, ease },
} as const;

const pad = (n: number) => String(n).padStart(2, "0");

export function Gallery({ photos, labels }: { photos: GalleryPhoto[]; labels: Labels }) {
  // Vilken bild som är öppen just nu. null = ingen (lightboxen är stängd).
  const [open, setOpen] = useState<number | null>(null);
  // Kommer ihåg vilken ruta man klickade på, så att fokus kan hoppa tillbaka dit.
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  const close = useCallback(() => {
    setOpen((current) => {
      if (current !== null) triggers.current[current]?.focus();
      return null;
    });
  }, []);

  return (
    <>
      <ul className="grid grid-cols-2 gap-8 md:col-span-12 md:grid-cols-4">
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <Frame
              photo={photo}
              index={i}
              hidden={open === i}
              viewLabel={labels.view}
              onOpen={() => setOpen(i)}
              buttonRef={(el) => {
                triggers.current[i] = el;
              }}
            />
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            photos={photos}
            index={open}
            labels={labels}
            onClose={close}
            onChange={setOpen}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/** En ruta i rutnätet: vit ram, liten 3D-lutning när man pekar på den. */
function Frame({
  photo,
  index,
  hidden,
  viewLabel,
  onOpen,
  buttonRef,
}: {
  photo: GalleryPhoto;
  index: number;
  hidden: boolean;
  viewLabel: string;
  onOpen: () => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const reduce = useReducedMotion();
  // Musens läge över bilden, från -0.5 (vänster/upp) till 0.5 (höger/ner).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  // Max 6 graders lutning, så det känns som ett foto som rör sig lite, inte en snurr.
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), spring);

  function onMove(e: PointerEvent<HTMLButtonElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    // perspective = hur "djup" 3D-effekten ser ut. Större tal = svagare effekt.
    <div className="[perspective:900px]">
      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label={`${viewLabel}: ${photo.title}`}
        className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* layoutId kopplar ihop rutan med den stora bilden i lightboxen,
            så Motion kan låta bilden flyga mellan dem. */}
        <motion.div
          layoutId={`photo-${index}`}
          layoutCrossfade={false}
          style={{ rotateX, rotateY }}
          transition={{ duration: 0.5, ease }}
          className={`rounded-card border border-primary/10 bg-white p-2.5 md:p-3 ${hidden ? "invisible" : ""}`}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
            {/* "Visa bild"-etiketten syns bara när man pekar på bilden eller tabbar till den. */}
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-1 rounded-card bg-primary/85 px-3 py-1.5 text-xs font-semibold tracking-wide text-surface opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              {viewLabel}
            </span>
          </div>
        </motion.div>
      </button>
    </div>
  );
}

/** Den stora vyn som öppnas när man klickar på en bild. */
function Lightbox({
  photos,
  index,
  labels,
  onClose,
  onChange,
}: {
  photos: GalleryPhoto[];
  index: number;
  labels: Labels;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = photos.length;
  const photo = photos[index];
  // Pilarna går runt: efter sista bilden kommer den första.
  const prev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange]);
  const next = useCallback(() => onChange((index + 1) % total), [index, total, onChange]);

  // Tangentbord: Esc stänger, piltangenterna bläddrar.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // Lås sidan bakom så den inte scrollar medan lightboxen är öppen, och flytta fokus till krysset.
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  const iconButton =
    "inline-flex size-11 items-center justify-center rounded-card border border-primary/15 text-primary transition hover:bg-primary hover:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
    >
      {/* Suddig bakgrund. Klick utanför bilden stänger. */}
      <motion.button
        type="button"
        aria-label={labels.close}
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-zoom-out bg-surface/75 backdrop-blur-md"
        {...fade}
      />

      <div className="relative flex max-h-full w-full max-w-3xl flex-col p-4 md:p-6">
        {/* Den vita ramen tonar in för sig, så att själva bilden aldrig tonas. */}
        <motion.div aria-hidden className="absolute inset-0 rounded-card border border-primary/10 bg-white" {...fade} />
        <motion.header className="relative mb-4 flex items-start justify-between gap-4" {...fade}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">
              <span aria-hidden>
                {pad(index + 1)} / {pad(total)}
              </span>
              <span className="sr-only">{labels.counter.replace("{current}", String(index + 1)).replace("{total}", String(total))}</span>
            </p>
            <h3 className="mt-1 font-display text-2xl text-primary md:text-3xl">{photo.title}</h3>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close} className={iconButton}>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </motion.header>

        {/* På mobil ligger bilden överst i full bredd och pilarna under den; på dator står pilarna på sidorna. */}
        <div className="relative flex min-h-0 flex-wrap items-center justify-between gap-3 md:flex-nowrap md:gap-5">
          <motion.button type="button" onClick={prev} aria-label={labels.prev} className={`${iconButton} shrink-0`} {...fade}>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </motion.button>

          {/* Samma layoutId som rutan i rutnätet: bilden flyger hit från sin plats. */}
          <motion.div
            layoutId={`photo-${index}`}
            layoutCrossfade={false}
            transition={{ duration: 0.5, ease }}
            className="relative order-first mx-auto aspect-[4/5] max-h-[62vh] basis-full overflow-hidden rounded-card md:order-none md:max-h-[68vh] md:basis-auto md:flex-1"
          >
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 640px, 90vw" className="object-cover" />
          </motion.div>

          <motion.button type="button" onClick={next} aria-label={labels.next} className={`${iconButton} shrink-0`} {...fade}>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        <motion.p className="relative mt-4 text-xs italic text-ink/60" {...fade}>
          {labels.credit}
        </motion.p>
      </div>
    </div>
  );
}
