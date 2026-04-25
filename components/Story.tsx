"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const POINTS = [
  {
    n: "01",
    title: "Bulgur, fijngewreven",
    text:
      "Fijne bulgur uit Şanlıurfa, met de hand gekneed met tomatenpasta, paprika en zes geheime kruiden. Geen vlees — nooit gehad.",
  },
  {
    n: "02",
    title: "Acht uur gerust",
    text:
      "Het deeg rust een nacht in de koeling. Daar gebeurt de magie: de smaken trekken in elkaar, het wordt rood en pittig.",
  },
  {
    n: "03",
    title: "Vandaag gerold",
    text:
      "Elke ochtend rollen we vers met de hand. Wat je vanavond eet is vanmorgen gemaakt — niet eerder, niet later.",
  },
];

export default function Story() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const lines = ref.current?.querySelectorAll<HTMLElement>("[data-line]");
      lines?.forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: line,
              start: "top 80%",
            },
          },
        );
      });

      // parallax on the photo
      const photo = ref.current?.querySelector<HTMLElement>("[data-photo]");
      if (photo) {
        gsap.to(photo, {
          y: -60,
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative bg-ink text-cream py-28 md:py-36 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <div data-line className="caps-sm text-rood-glow mb-5">Het verhaal</div>
            <h2 data-line className="display text-cream text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.94]">
              Drie stappen.
              <br />
              <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
                Eén traditie.
              </span>
            </h2>
            <p data-line className="mt-6 text-cream/65 max-w-md leading-relaxed">
              Çiğköfte is geen modegril. Het is honderden jaren oud, geboren in
              Şanlıurfa, en het wordt nog precies zo gemaakt — alleen dan in
              Amersfoort.
            </p>

            <div data-photo className="mt-10 relative aspect-[4/5] rounded-2xl overflow-hidden border border-cream/10 max-w-[360px]">
              <Image
                src="/assets/menu/65b6a8af7e46a_Cigkoftem_famillie_pakket.png"
                alt="Çiğköfte familie pakket"
                fill
                sizes="360px"
                className="object-contain p-6 bg-rood-deep"
              />
              <div className="absolute bottom-4 left-4 caps-sm text-cream/70">
                Vers — Şanlıurfa-stijl
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-12 space-y-14">
            {POINTS.map((p) => (
              <article key={p.n} data-line className="grid grid-cols-[auto_1fr] gap-8 pb-14 border-b border-cream/10 last:border-0">
                <div className="mono text-rood-glow text-lg pt-2">{p.n}</div>
                <div>
                  <h3 className="display text-cream text-3xl md:text-4xl leading-[1.05] mb-3">
                    {p.title}
                  </h3>
                  <p className="text-cream/70 leading-relaxed max-w-xl">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
