"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { PRODUCTS } from "@/lib/products";

export default function FeatureDishes() {
  // Pick "Verse gerechten" category dishes with images
  const featured = PRODUCTS.filter(
    (p) => p.category === "Verse gerechten" && p.image,
  ).slice(0, 3);

  return (
    <section className="relative py-20 md:py-28 px-6 md:px-10 bg-creme">
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-16">
          <div>
            <div className="script text-terracotta text-3xl md:text-4xl leading-none">
              vandaag
            </div>
            <h2 className="italic-bold text-koffie text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] mt-2 max-w-3xl">
              Vers uit onze
              <span className="text-terracotta"> keuken.</span>
            </h2>
          </div>
          <Link
            href="/menu"
            className="caps-sm text-koffie hover:text-terracotta transition inline-flex items-center gap-2 group"
          >
            Bekijk het hele menu
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {featured.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link href={`/menu#${p.slug}`} className="group block">
                <div className="relative aspect-square overflow-hidden bg-roze-soft">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[900ms] group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="italic-bold text-koffie text-2xl md:text-3xl leading-tight flex-1">
                    {p.name}
                  </h3>
                  <div className="italic-bold text-terracotta text-2xl whitespace-nowrap">
                    € {p.price.toFixed(2)}
                  </div>
                </div>
                {p.desc && (
                  <p className="mt-2 text-koffie-soft leading-relaxed line-clamp-2">
                    {p.desc}
                  </p>
                )}
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
