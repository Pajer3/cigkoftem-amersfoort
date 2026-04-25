"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Word-stagger reveal (over flow:hidden mask)
      const words = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
      if (words?.length) {
        gsap.fromTo(
          words,
          { y: "115%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.06,
            delay: 0.25,
          },
        );
      }
      // Floating dish — gentle bob + initial drop
      const dish = ref.current?.querySelector<HTMLElement>("[data-dish]");
      if (dish) {
        gsap.fromTo(
          dish,
          { y: 60, opacity: 0, scale: 0.92, rotate: -6 },
          { y: 0, opacity: 1, scale: 1, rotate: 0, duration: 1.4, delay: 0.3, ease: "expo.out" },
        );
        gsap.to(dish, {
          y: -14,
          rotate: 2,
          duration: 4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.5,
        });
      }
      // Sun spin
      const sun = ref.current?.querySelector<HTMLElement>("[data-sun]");
      if (sun) {
        gsap.to(sun, {
          rotation: 360,
          duration: 60,
          ease: "none",
          repeat: -1,
        });
      }
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative w-full bg-cream pt-28 md:pt-32 pb-12 md:pb-20 overflow-hidden"
    >
      {/* Decorative sunburst behind the dish */}
      <div
        data-sun
        aria-hidden
        className="absolute top-1/2 right-[-10%] md:right-[5%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] -translate-y-1/2 pointer-events-none"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full text-rood/[0.08]">
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={i}
              x="99"
              y="0"
              width="2"
              height="100"
              fill="currentColor"
              transform={`rotate(${(360 / 24) * i} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="40" fill="currentColor" />
        </svg>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* LEFT — text */}
          <div className="lg:col-span-7 pt-4 md:pt-10">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-rood-soft text-rood-deep border border-rood/20 rounded-full px-4 py-1.5 mb-7"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-rood opacity-60 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-rood" />
              </span>
              <span className="caps-sm">Vandaag open · Bezorgd binnen 35 min</span>
            </motion.div>

            <h1 className="display text-ink text-[clamp(2.8rem,8vw,7rem)]">
              <span className="block overflow-hidden">
                <span data-word className="inline-block">Vers gerold.</span>
              </span>
              <span className="block overflow-hidden">
                <span data-word className="inline-block">Echt</span>{" "}
                <span data-word className="inline-block text-rood">vegan.</span>
              </span>
              <span className="block overflow-hidden">
                <span data-word className="inline-block">Helemaal</span>{" "}
                <span data-word className="inline-block italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
                  Amersfoort.
                </span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <p className="mt-7 text-ink-soft text-base md:text-lg leading-relaxed max-w-xl">
                De authentieke Şanlıurfa-traditie: bulgur, tomatenpasta, kruiden en
                granaatappel — geen vlees, alleen smaak. Vers bij ons gerold,
                bij jou bezorgd.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 items-center">
                <Link
                  href="/menu"
                  className="group inline-flex items-center gap-2.5 bg-rood hover:bg-rood-deep text-cream px-7 py-4 rounded-full transition-colors font-medium text-base"
                >
                  Bestel online
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2.5 border border-ink/20 hover:border-ink text-ink hover:bg-ink/5 px-7 py-4 rounded-full transition font-medium"
                >
                  Bekijk het menu
                </Link>
              </div>

              <div className="mt-12 pt-7 border-t border-line flex flex-wrap items-center gap-x-8 gap-y-3">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 16 16" className="text-saffraan">
                      <path d="M8 1l2.2 4.7L15 6.4l-3.6 3.4.9 5L8 12.3l-4.3 2.5.9-5L1 6.4l4.8-.7z" fill="currentColor" />
                    </svg>
                  ))}
                  <span className="ml-2 mono text-sm text-ink">5,0</span>
                  <span className="caps-sm text-ink-mute">31 reviews</span>
                </div>
                <span className="caps-sm text-ink-mute">|</span>
                <span className="caps-sm text-ink-mute">100% Plantaardig</span>
                <span className="caps-sm text-ink-mute">|</span>
                <span className="caps-sm text-ink-mute">Halal · Vegan · Lactosevrij</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — hero dish */}
          <div className="lg:col-span-5 relative">
            <div data-dish className="relative aspect-square w-full max-w-[520px] mx-auto">
              <Image
                src="/assets/menu/65b6a9386ad33_Cigkoftem_famillie_pakket.png"
                alt="Çiğköfte familie pakket"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain drop-shadow-[0_30px_60px_rgba(156,26,19,0.18)]"
              />
            </div>
            {/* Floating price tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ delay: 1.4, duration: 0.6, type: "spring", bounce: 0.4 }}
              className="absolute top-[8%] right-[2%] md:right-[6%] bg-rood text-cream rounded-full w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center shadow-xl"
            >
              <span className="caps-sm text-cream/80">vanaf</span>
              <span className="display text-2xl md:text-3xl">€7</span>
              <span className="caps-sm text-cream/80">per wrap</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
