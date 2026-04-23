"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";

export default function VisitStrip() {
  return (
    <section className="py-20 md:py-28 bg-creme">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <div className="script text-terracotta text-3xl md:text-4xl leading-none">
            kom langs
          </div>
          <h2 className="italic-bold text-koffie text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] mt-2">
            Kamp 5,
            <br />
            <span className="text-terracotta">Amersfoort.</span>
          </h2>
          <p className="mt-6 text-koffie-soft text-lg leading-relaxed max-w-md">
            In het hart van Amersfoort — zelfde straat als de andere mooie
            winkels. Kom een bordje halen, of bestel online en we fietsen het
            naar u toe.
          </p>

          <div className="mt-8 grid gap-3 max-w-md">
            <div className="border-t border-koffie/15 pt-3 flex items-baseline justify-between">
              <span>Maandag – Vrijdag</span>
              <span className="caps-sm text-koffie-soft">11:00 – 20:00</span>
            </div>
            <div className="border-t border-koffie/15 pt-3 flex items-baseline justify-between">
              <span>Bezorgen</span>
              <span className="caps-sm text-koffie-soft">17:00 – 20:30</span>
            </div>
            <div className="border-t border-koffie/15 pt-3 flex items-baseline justify-between">
              <span>Weekend</span>
              <span className="caps-sm text-koffie-soft">Gesloten</span>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="caps-sm bg-terracotta hover:bg-terracotta-deep text-creme px-7 py-3.5 rounded-full transition"
            >
              Bestel nu
            </Link>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Wit+Lof+Kamp+5+Amersfoort"
              target="_blank"
              rel="noopener noreferrer"
              className="caps-sm border border-koffie text-koffie hover:bg-koffie hover:text-creme px-7 py-3.5 rounded-full transition"
            >
              Route
            </a>
          </div>
        </motion.div>

        <div className="lg:col-span-7 relative aspect-[5/4] rounded-sm overflow-hidden bg-roze-soft">
          <Image
            src="/assets/brand/zomer.jpg"
            alt="Wit Lof Amersfoort — keuken"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
          <div className="absolute top-6 right-6 bg-creme px-4 py-2">
            <div className="script text-terracotta text-2xl leading-none">
              welkom!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
