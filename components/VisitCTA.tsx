"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function VisitCTA() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="bg-rood text-cream rounded-[2.5rem] p-10 md:p-16 lg:p-20 relative overflow-hidden">
          <motion.div
            aria-hidden
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full bg-rood-deep/40 pointer-events-none"
          />
          <motion.div
            aria-hidden
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="absolute -top-20 -left-20 w-[280px] h-[280px] rounded-full bg-rood-glow/30 pointer-events-none"
          />

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="caps-sm text-cream/75 mb-5">Of kom langs</div>
              <h2 className="display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95]">
                Van Randwijcklaan 18.
                <br />
                <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
                  Zien we je vanavond?
                </span>
              </h2>
              <p className="mt-6 text-cream/75 max-w-lg leading-relaxed">
                Open elke dag behalve maandag, van 13:15 tot 22:00. Loop binnen,
                of bel ons als je iets speciaals wil regelen.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/menu"
                  className="caps bg-cream text-rood-deep hover:bg-saffraan hover:text-ink px-7 py-4 rounded-full transition inline-flex items-center gap-2"
                >
                  Bestel online →
                </Link>
                <a
                  href="tel:0334756715"
                  className="caps border border-cream/30 hover:border-cream text-cream hover:bg-cream/10 px-7 py-4 rounded-full transition inline-flex items-center gap-2"
                >
                  Bel 033 475 6715
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <div className="space-y-5">
                <Row k="Adres" v="Van Randwijcklaan 18" />
                <Row k="Postcode" v="3814 AL Amersfoort" />
                <Row k="Telefoon" v="033 475 6715" />
                <Row k="Maandag" v="Gesloten" />
                <Row k="Di — Zo" v="13:15 — 22:00" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-6 pb-3 border-b border-cream/15">
      <span className="caps-sm text-cream/60">{k}</span>
      <span className="mono text-cream font-medium text-right">{v}</span>
    </div>
  );
}
