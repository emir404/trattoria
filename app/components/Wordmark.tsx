"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./Reveal";

const LINES = ["Trattoria", "Lara"] as const;

/**
 * Typographic wordmark for Trattoria Lara. Renders the name in the Fraunces
 * display serif with a per-letter reveal. Colour is inherited via
 * `currentColor` (hero uses `text-accent`, footer uses `text-background`).
 */
export function Wordmark({
  className,
  delay = 0.4,
  play,
}: {
  className?: string;
  delay?: number;
  /** When provided, controls the animation instead of playing on mount. */
  play?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const visible = play === undefined || play;

  let letterIndex = 0;

  return (
    <div
      className={`flex flex-col items-center justify-center font-serif uppercase leading-[0.86] tracking-[0.01em] ${className ?? ""}`}
      role="img"
      aria-label="Trattoria Lara"
      style={{ fontVariationSettings: '"SOFT" 4, "WONK" 1, "opsz" 144' }}
    >
      {LINES.map((line, lineIdx) => (
        <span
          key={line}
          aria-hidden
          className="block whitespace-nowrap text-[clamp(56px,15vw,164px)]"
        >
          {line.split("").map((char) => {
            const i = letterIndex++;
            return (
              <motion.span
                key={`${line}-${i}`}
                className="inline-block"
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: "40%", rotate: lineIdx % 2 ? 3 : -3 }
                }
                animate={
                  visible
                    ? { opacity: 1, y: 0, rotate: 0 }
                    : reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: "40%", rotate: lineIdx % 2 ? 3 : -3 }
                }
                transition={{
                  duration: reducedMotion ? 0.6 : 0.9,
                  delay: delay + i * 0.05,
                  ease: EASE,
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </div>
  );
}
