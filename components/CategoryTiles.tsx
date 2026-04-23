"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { PRODUCTS, CATEGORIES } from "@/lib/products";

export default function CategoryTiles() {
  const tiles = CATEGORIES.map((c) => {
    const sample = PRODUCTS.find((p) => p.category === c.name && p.image);
    return { ...c, image: sample?.image || "" };
  }).filter((t) => t.image);

  return (
    <section className="relative py-20 md:py-28 bg-roze-soft">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 mb-10 md:mb-14">
        <div className="script text-terracotta text-3xl md:text-4xl leading-none">
          zes werelden
        </div>
        <h2 className="italic-bold text-koffie text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] mt-2 max-w-3xl">
          Kies waar je
          <span className="text-terracotta"> zin in hebt.</span>
        </h2>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        {tiles.map((t, i) => (
          <motion.div
            key={t.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.6,
              delay: i * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={`/menu?category=${t.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden bg-creme rounded-sm"
            >
              {t.image && (
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 17vw"
                  className="object-cover transition-transform duration-[800ms] group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-koffie/80 via-koffie/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="caps-sm text-boter">{t.count} items</div>
                <div className="italic-bold text-creme text-xl md:text-2xl leading-tight mt-1">
                  {t.name}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
