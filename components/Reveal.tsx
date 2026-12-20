"use client";

// Mjuka animationer med biblioteket Motion (motion.dev).
// "use client" betyder att den här komponenten körs i webbläsaren, eftersom
// animationer behöver veta när något syns på skärmen.

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

// Samma mjuka kurva överallt: snabb start, lugn inbromsning.
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Lägg runt hela sidan. reducedMotion="user" betyder: om besökaren har slagit på
 * "Minska rörelse" i sin dator eller telefon hoppar Motion över all förflyttning
 * och låter bara saker tona in, utan att något glider.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Fördröjning i sekunder, t.ex. för att bilder i en rad ska komma en i taget. */
  delay?: number;
  /** Hur många pixlar elementet glider uppåt. 0 = bara tona in. */
  y?: number;
  /** Tona in direkt när sidan laddas i stället för när man scrollar dit (för heron). */
  onLoad?: boolean;
};

/**
 * Används bara på text. Bilder visas alltid direkt, annars ser det ut som att de laddar långsamt.
 * Tonar in och låter innehållet glida upp en bit, en gång,
 * när det kommer in i bild. Ändrar aldrig storlek eller läge i rutnätet,
 * så inget överlappar.
 */
export function Reveal({ children, className, delay = 0, y = 28, onLoad = false }: RevealProps) {
  const hidden = { opacity: 0, y };
  const shown = { opacity: 1, y: 0 };
  const transition = { duration: 0.9, ease, delay };

  if (onLoad) {
    return (
      <motion.div className={className} initial={hidden} animate={shown} transition={transition}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      // once: animera bara första gången. amount: starta när 20 % syns.
      viewport={{ once: true, amount: 0.2 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
