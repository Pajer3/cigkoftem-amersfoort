"use client";

import { motion } from "motion/react";

const REVIEWS = [
  {
    quote:
      "Eerlijk de beste lunch die ik in Amersfoort heb gehad. Zalm-bowl is verslavend.",
    name: "Esther",
    context: "Vaste klant",
  },
  {
    quote:
      "Bestel al jaren bij Wit-lof voor ons kantoor. Snel, vers, en altijd met een glimlach aan de deur.",
    name: "Peter — DGA",
    context: "Zakelijke catering",
  },
  {
    quote:
      "De stamppot met vegan balletjes is echt zó lekker. Mijn kids vragen er om.",
    name: "Marieke",
    context: "Gezin Amersfoort",
  },
];

export default function Reviews() {
  return (
    <section className="py-20 md:py-28 bg-terracotta text-creme">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <div className="script text-boter text-3xl md:text-4xl leading-none">
              klanten zeggen
            </div>
            <h2 className="italic-bold text-creme text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] mt-2 max-w-3xl">
              Dit is waar we
              <br />
              <span className="text-boter">voor gaan.</span>
            </h2>
          </div>
          <div className="caps-sm text-boter text-center">
            ★ ★ ★ ★ ★
            <br />
            5.0 gemiddeld
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="border-t border-creme/30 pt-6"
            >
              <blockquote className="italic-bold text-creme text-xl md:text-2xl leading-snug">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <div className="text-creme">{r.name}</div>
                <div className="caps-sm text-boter mt-1">{r.context}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
