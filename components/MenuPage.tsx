"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { CATEGORIES, DISHES, eur, type Dish } from "@/lib/data";

export default function MenuPage() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>("Pakketten");
  const [filtered, setFiltered] = useState<Dish[]>(
    DISHES.filter((d) => d.category === "Pakketten"),
  );

  useEffect(() => {
    setFiltered(DISHES.filter((d) => d.category === active));
  }, [active]);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-menu-title]",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "expo.out" },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream pt-32 md:pt-40 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div data-menu-title className="text-center mb-12 md:mb-16">
          <div className="caps-sm text-rood mb-4">Het menu</div>
          <h1 className="display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">
            Alles op de
            <br />
            <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
              kaart.
            </span>
          </h1>
          <p className="mt-6 text-ink-soft max-w-xl mx-auto">
            {DISHES.length} gerechten — alles 100% plantaardig, vers gerold,
            verkrijgbaar voor afhalen of bezorging.
          </p>
        </div>

        {/* Category pills */}
        <div className="sticky top-[72px] z-30 -mx-6 md:-mx-10 px-6 md:px-10 py-4 bg-cream/85 backdrop-blur-md mb-10 border-b border-line">
          <LayoutGroup id="menu-pills">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {CATEGORIES.map((cat) => {
                const count = DISHES.filter((d) => d.category === cat).length;
                if (!count) return null;
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`relative caps-sm px-5 py-2.5 rounded-full whitespace-nowrap transition-colors ${
                      isActive ? "text-cream" : "text-ink-soft hover:text-ink bg-paper border border-line"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-pill"
                        className="absolute inset-0 bg-rood rounded-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {cat}
                      <span className={`mono text-[0.6rem] ${isActive ? "opacity-80" : "opacity-50"}`}>
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((d, i) => (
              <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="group bg-paper rounded-3xl border border-line hover:border-rood/40 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-cream-warm overflow-hidden">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-6 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="display text-xl leading-[1.1] flex-1">{d.name}</h3>
                    <div className="mono text-rood font-semibold shrink-0">{eur(d.price)}</div>
                  </div>
                  {d.description && (
                    <p className="text-ink-mute text-sm leading-relaxed mt-2 line-clamp-3">
                      {d.description}
                    </p>
                  )}
                  <button className="mt-5 caps-sm text-ink hover:text-rood transition flex items-center gap-1.5 group/btn">
                    + Toevoegen
                    <span className="opacity-0 group-hover/btn:opacity-100 transition">→</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
