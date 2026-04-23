"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FietsStory() {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!imgRef.current) return;
    gsap.to(imgRef.current, {
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-creme overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="script text-terracotta text-3xl md:text-4xl leading-none">
            onze fietsen
          </div>
          <h2 className="italic-bold text-koffie text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] mt-2">
            Schoon &amp; stil
            <br />
            <span className="text-terracotta">aan de deur.</span>
          </h2>
          <p className="mt-6 text-koffie-soft text-lg leading-relaxed max-w-md">
            Onze bezorgers rijden op <strong className="text-koffie">elektrische fietsen</strong>.
            Geen uitlaatgassen voor uw deur, geen gebrom — alleen een snelle
            belletje en uw warme maaltijd in de hand.
          </p>
          <p className="mt-4 text-koffie-soft leading-relaxed max-w-md">
            Bezorggebied: Amersfoort en directe omstreken. Streven: binnen 30
            min na bestelling bij u aan tafel.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <div className="italic-bold text-terracotta text-4xl">100%</div>
              <div className="caps-sm text-koffie-soft mt-2">Elektrisch</div>
            </div>
            <div>
              <div className="italic-bold text-terracotta text-4xl">~30</div>
              <div className="caps-sm text-koffie-soft mt-2">Min / levering</div>
            </div>
            <div>
              <div className="italic-bold text-terracotta text-4xl">5 ★</div>
              <div className="caps-sm text-koffie-soft mt-2">Klant review</div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 relative aspect-[4/5] md:aspect-[5/4] rounded-sm overflow-hidden bg-roze-soft"
        >
          <div ref={imgRef} className="absolute inset-[-8%]">
            <Image
              src="/assets/brand/bezorgfietsen.jpg"
              alt="Elektrische bezorgfietsen Wit Lof"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="absolute top-5 left-5 bg-creme px-4 py-2">
            <div className="script text-terracotta text-2xl leading-none">
              duurzaam
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
