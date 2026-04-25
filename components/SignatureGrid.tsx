"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bySignature, eur } from "@/lib/data";

export default function SignatureGrid() {
  const ref = useRef<HTMLElement>(null);
  const dishes = bySignature();

  useGSAP(
    () => {
      const cards = ref.current?.querySelectorAll<HTMLElement>("[data-card]");
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 75%",
            },
          },
        );
      }
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="bg-cream py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="caps-sm text-rood mb-3">Onze klassiekers</div>
            <h2 className="display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] max-w-3xl">
              Vijf gerechten die je <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>moet</span> proeven.
            </h2>
          </div>
          <Link
            href="/menu"
            className="caps inline-flex items-center gap-2 text-ink hover:text-rood transition self-start md:self-end"
          >
            Hele menu →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {dishes.map((d, i) => (
            <article
              key={d.id}
              data-card
              className={`group relative bg-paper rounded-3xl overflow-hidden border border-line hover:border-rood/40 transition-all duration-500 ${
                i === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <Link href="/menu" className="block">
                <div className={`relative bg-cream-warm overflow-hidden ${i === 0 ? "aspect-[2/1]" : "aspect-[4/3]"}`}>
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={90}
                    className="object-contain p-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 caps-sm text-ink-mute bg-cream/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    {d.category}
                  </div>
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="display text-2xl md:text-3xl leading-[1.05] mb-1.5">
                      {d.name}
                    </h3>
                    {d.description && (
                      <p className="text-ink-mute text-sm line-clamp-2">{d.description}</p>
                    )}
                  </div>
                  <div className="shrink-0 flex flex-col items-end">
                    <div className="mono text-rood font-semibold text-lg">{eur(d.price)}</div>
                    <span className="caps-sm text-ink-mute mt-1 group-hover:text-rood transition">Toevoegen →</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
