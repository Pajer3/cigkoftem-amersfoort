"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const REVIEWS = [
  {
    text: "Eindelijk authentieke çiğköfte in Amersfoort. Smaakt precies zoals in Şanlıurfa, die smaak die ik miste.",
    author: "Ayşe K.",
    role: "Vaste klant",
  },
  {
    text: "Vegan zonder dat het saai is. De big wrap is mijn vaste lunch geworden — vers, vol en niet duur.",
    author: "Daan v.d. Berg",
    role: "Yogadocent",
  },
  {
    text: "Bezorging was binnen 25 minuten, alles warm en verpakt. Vier sterren? Vijf, makkelijk.",
    author: "Selma D.",
    role: "Soldaat fitness",
  },
  {
    text: "Het familie-pakket gehaald voor zes mensen. Iedereen ging plat. Kunnen ze niet snel een filiaal in Utrecht openen?",
    author: "Jeroen M.",
    role: "Architect",
  },
];

export default function Reviews() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = ref.current?.querySelectorAll<HTMLElement>("[data-review]");
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: ref.current, start: "top 80%" },
          },
        );
      }
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream-warm py-24 md:py-32 border-y border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="caps-sm text-rood mb-3">Wat klanten zeggen</div>
            <h2 className="display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] max-w-3xl">
              5 sterren.{" "}
              <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
                31 keer.
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="22" height="22" viewBox="0 0 16 16" className="text-saffraan">
                <path d="M8 1l2.2 4.7L15 6.4l-3.6 3.4.9 5L8 12.3l-4.3 2.5.9-5L1 6.4l4.8-.7z" fill="currentColor" />
              </svg>
            ))}
            <span className="mono text-ink ml-2 text-lg font-semibold">5,0 / 5</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {REVIEWS.map((r, i) => (
            <article
              key={i}
              data-review
              className="bg-paper rounded-3xl p-8 md:p-10 border border-line hover:border-rood/30 transition group"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} width="14" height="14" viewBox="0 0 16 16" className="text-saffraan">
                    <path d="M8 1l2.2 4.7L15 6.4l-3.6 3.4.9 5L8 12.3l-4.3 2.5.9-5L1 6.4l4.8-.7z" fill="currentColor" />
                  </svg>
                ))}
              </div>
              <p className="text-ink text-lg md:text-xl leading-relaxed mb-6 font-medium">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-line">
                <div>
                  <div className="font-semibold text-ink">{r.author}</div>
                  <div className="caps-sm text-ink-mute mt-0.5">{r.role}</div>
                </div>
                <div className="caps-sm text-ink-mute group-hover:text-rood transition">
                  Geverifieerd
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
