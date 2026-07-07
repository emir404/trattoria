"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./Reveal";

const IMAGES = [
  { src: "/images/gallery-1.jpg", alt: "Antipasto Misto – gemischte italienische Vorspeisen" },
  { src: "/images/gallery-2.jpg", alt: "Pizza Trattoria mit Parmaschinken und Rucola" },
  { src: "/images/gallery-3.jpg", alt: "Tagliatelle Mari e Monti mit Fisch und Gemüse" },
  { src: "/images/gallery-4.jpg", alt: "Insalata Siciliana mit Thunfisch, Oliven und Eiern" },
  { src: "/images/gallery-5.jpg", alt: "Fischteller vom Grill" },
  { src: "/images/gallery-6.jpg", alt: "Carpaccio vom Rinderfilet mit Rucola und Parmesan" },
  { src: "/images/gallery-7.jpg", alt: "Terrasse der Trattoria Lara im Sonnenschein" },
  { src: "/images/gallery-8.jpg", alt: "Bartheke und Sitzecke im Innenraum" },
  { src: "/images/gallery-9.jpg", alt: "Eingang der Trattoria Lara in der Falkenstraße" },
];

export function Gallery() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-background px-6 py-16 sm:px-10 lg:px-[min(10.5vw,152px)]">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {IMAGES.map((image, i) => (
          <motion.div
            key={image.src}
            className="group relative aspect-[3/4] overflow-clip sm:aspect-[385/510]"
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 48,
              scale: reducedMotion ? 1 : 1.04,
            }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: (i % 3) * 0.12, ease: EASE }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
