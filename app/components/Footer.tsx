"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const MARQUEE_TEXT =
  "Ristorante · Pizzeria · Mediterrane Küche · Lübeck St. Jürgen · ";

const FACEBOOK_URL = "https://www.facebook.com/RestaurantTrattoriaLara";

const HOURS_SUMMARY = [
  { days: "Montag", time: "Ruhetag" },
  { days: "Dienstag – Freitag", time: "17:00 – 22:00" },
  { days: "Sa, So & Feiertage", time: "12:00 – 22:00" },
];

function wrap(min: number, max: number, v: number): number {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function VelocityMarquee() {
  const reducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    let moveBy = direction.current * -1.5 * (delta / 1000);
    if (velocityFactor.get() < 0) direction.current = -1;
    else if (velocityFactor.get() > 0) direction.current = 1;
    moveBy += moveBy * Math.abs(velocityFactor.get());
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  return (
    <div className="border-y border-foreground/10 py-5 sm:py-7">
      <p className="sr-only">
        Ristorante, Pizzeria, mediterrane Küche in Lübeck St. Jürgen.
      </p>
      <div aria-hidden className="overflow-hidden whitespace-nowrap">
        <motion.div className="flex w-max whitespace-nowrap" style={{ x }}>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="shrink-0 font-semibold uppercase leading-none tracking-[-0.02em] text-foreground text-[clamp(28px,5vw,56px)]"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function FooterLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-background/55">
      {children}
    </p>
  );
}

export function Footer({ curtain = true }: { curtain?: boolean }) {
  const footerRef = useRef<HTMLElement>(null);

  // The curtain reveal only works when the whole footer fits in the viewport;
  // otherwise its top (contact/legal links) would be unreachable.
  const [fitsViewport, setFitsViewport] = useState(true);

  useEffect(() => {
    const check = () => {
      setFitsViewport(
        (footerRef.current?.offsetHeight ?? 0) <= window.innerHeight,
      );
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const sticky = curtain && fitsViewport;

  return (
    <>
      {/* Marquee strip — stays in the dark page flow above the footer curtain */}
      {curtain && (
        <div className="relative z-10 bg-background">
          <VelocityMarquee />
        </div>
      )}

      <footer
        ref={footerRef}
        className={`bg-accent text-background ${
          sticky ? "sticky bottom-0 z-0 motion-reduce:static" : ""
        }`}
      >
        <div className="px-6 py-12 sm:px-10 lg:px-[min(10.5vw,152px)] lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-x-16">
            {/* Brand */}
            <div>
              <Image
                src="/images/logo.png"
                alt="Ristorante-Pizzeria Trattoria Lara – Logo"
                width={360}
                height={174}
                className="h-20 w-auto"
              />
              <p className="mt-5 max-w-[36ch] text-[14px] font-medium leading-[1.6] text-background/70">
                Ristorante-Pizzeria · Italienische Küche
                <br />
                Falkenstraße 16, 23564 Lübeck · St. Jürgen
              </p>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-background transition-opacity hover:opacity-60 sm:min-h-0"
              >
                Folgen auf Facebook
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>

            {/* Kontakt */}
            <div>
              <FooterLabel>Kontakt</FooterLabel>
              <div className="mt-4 flex flex-col gap-1 text-[15px] font-semibold">
                <a
                  href="tel:+4945139689244"
                  className="min-h-11 py-1.5 transition-opacity hover:opacity-60 sm:min-h-0 sm:py-0.5"
                >
                  0451 39689244
                </a>
                <a
                  href="tel:+4917662724242"
                  className="min-h-11 py-1.5 transition-opacity hover:opacity-60 sm:min-h-0 sm:py-0.5"
                >
                  Mobil 0176 62724242
                </a>
              </div>
              <Link
                href="/reservierung"
                className="mt-5 inline-flex h-11 items-center justify-center bg-background px-6 font-semibold text-[14px] uppercase tracking-[-0.14px] text-foreground transition-transform duration-200 hover:scale-[1.03]"
              >
                Tisch reservieren
              </Link>
            </div>

            {/* Öffnungszeiten */}
            <div>
              <FooterLabel>Öffnungszeiten</FooterLabel>
              <dl className="mt-4 flex flex-col gap-2.5 text-[14px]">
                {HOURS_SUMMARY.map((row) => (
                  <div key={row.days} className="flex flex-col">
                    <dt className="font-semibold text-background">
                      {row.days}
                    </dt>
                    <dd className="font-medium tabular-nums text-background/70">
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col gap-4 border-t border-background/20 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
            <p className="text-[13px] font-semibold text-background/60">
              © {new Date().getFullYear()} Ristorante-Pizzeria Trattoria Lara
            </p>
            <div className="flex items-center gap-6 text-[13px] font-semibold">
              <Link
                href="/impressum"
                className="min-h-11 py-2 transition-opacity hover:opacity-60 sm:min-h-0 sm:py-0"
              >
                Impressum
              </Link>
              <Link
                href="/datenschutz"
                className="min-h-11 py-2 transition-opacity hover:opacity-60 sm:min-h-0 sm:py-0"
              >
                Datenschutz
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
