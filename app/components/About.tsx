"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Reveal, TextLineReveal, EASE } from "./Reveal";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Trattoria+Lara+Falkenstra%C3%9Fe+16+23564+L%C3%BCbeck";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const photoLargeY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const photoSmallY = useTransform(scrollYProgress, [0, 1], [110, -110]);

  return (
    <section
      id="ueber-uns"
      ref={ref}
      className="relative overflow-clip bg-background px-6 py-20 sm:px-10 lg:px-[min(10.5vw,152px)] lg:py-[120px]"
    >
      {/* Decorative stars */}
      <motion.div
        className="pointer-events-none absolute left-[47%] top-16 hidden h-10 w-10 lg:block"
        initial={{ opacity: 0, scale: 0, rotate: -60 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
      >
        <Image src="/images/star-1.svg" alt="" fill />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute bottom-[14%] left-[40%] hidden h-12 w-12 lg:block"
        initial={{ opacity: 0, scale: 0, rotate: 60 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
      >
        <Image src="/images/star-2.svg" alt="" fill />
      </motion.div>

      <div className="grid gap-14 lg:grid-cols-[minmax(0,42%)_minmax(0,1fr)] lg:gap-20">
        {/* Text column */}
        <div className="flex flex-col items-start">
          <TextLineReveal
            as="h2"
            lines={["Willkommen", "Benvenuto"]}
            className="font-serif leading-[1.05] tracking-[-0.01em] text-foreground text-[clamp(40px,5.5vw,56px)]"
          />

          <Reveal delay={0.15} className="mt-10 max-w-[420px]">
            <p className="text-[16px] font-medium leading-[1.6] text-foreground/90">
              Ristorante-Pizzeria Trattoria Lara ist ein Speiselokal der
              gehobeneren Gastronomie. Erkunden Sie unsere mediterrane Küche der
              ganz besonderen italienischen Art – von den Klassikern über Pasta
              und Pizza bis hin zu herzhaften Fleischgerichten. Alle Gerichte
              werden frisch für Sie zubereitet.
            </p>
            <p className="mt-5 text-[16px] font-medium leading-[1.6] text-foreground/90">
              Genießen Sie unsere originalen Gerichte aus dem ländlichen Raum
              Italiens mit Freunden, Familie oder Ihren Arbeitskollegen in einer
              gemütlichen Atmosphäre, die zum Verweilen einlädt – im Lübecker
              Stadtteil St. Jürgen. Wir wünschen Ihnen Buon Appetito!
            </p>
          </Reveal>

          {/* Quote card */}
          <motion.figure
            className="relative mt-12 w-full max-w-[420px] bg-surface p-6 pb-10"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 48, scale: reducedMotion ? 1 : 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
          >
            <motion.div
              className="absolute left-0 top-0 h-[43px] w-[61px]"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            >
              <Image src="/images/quote-open.svg" alt="" fill />
            </motion.div>
            <motion.div
              className="absolute bottom-0 right-0 h-[43px] w-[61px] rotate-180"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            >
              <Image src="/images/quote-close.svg" alt="" fill />
            </motion.div>
            <blockquote
              className="relative font-serif text-[24px] leading-[1.3] text-white"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              Wir kochen und bedienen Sie mit Herz und Leidenschaft. Dafür steht
              unsere Küche und Gastfreundschaft.
            </blockquote>
            <figcaption className="relative mt-4 text-[13px] font-semibold uppercase tracking-[0.04em] text-foreground/60">
              Ihr Team der Trattoria Lara
            </figcaption>
          </motion.figure>

          <Reveal delay={0.2} className="mt-10">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-3 font-semibold text-[16px] tracking-[-0.16px] text-foreground"
            >
              FINDET UNS AUF GOOGLE MAPS
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"
              >
                →
              </span>
            </a>
          </Reveal>
        </div>

        {/* Photo column */}
        <div className="relative">
          <motion.div
            className="relative aspect-[593/777] w-full max-w-[594px] overflow-clip lg:ml-auto"
            style={reducedMotion ? undefined : { y: photoLargeY }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: reducedMotion ? 1 : 1.15, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <Image
                src="/images/about-1.jpg"
                alt="Gemütliche Sitzplätze im Innenraum der Trattoria Lara"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="relative -mt-16 mr-auto aspect-[487/303] w-[78%] max-w-[487px] overflow-clip shadow-2xl lg:absolute lg:-left-24 lg:bottom-6 lg:mt-0 lg:w-[68%]"
            style={reducedMotion ? undefined : { y: photoSmallY }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: reducedMotion ? 1 : 1.15, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
            >
              <Image
                src="/images/about-2.jpg"
                alt="Pizza Trattoria mit Parmaschinken, Rucola und Parmesan"
                fill
                sizes="(max-width: 1024px) 80vw, 34vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
