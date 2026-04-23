"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PRODUCTS } from "@/lib/products";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  const foodInLetter =
    PRODUCTS.find((p) => p.image && p.name.toLowerCase().includes("bowl")) ||
    PRODUCTS.find((p) => p.image);

  useGSAP(() => {
    if (letterRef.current) {
      gsap.to(letterRef.current, {
        backgroundPositionY: "70%",
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    const fades = ref.current?.querySelectorAll<HTMLElement>("[data-hero-fade]");
    if (fades?.length) {
      gsap.fromTo(
        fades,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        },
      );
    }
  });

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full bg-creme overflow-hidden flex flex-col"
    >
      {/* Subtle hand-drawn bicycle line-art behind letters */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <g
          stroke="#F3D4C3"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 100 640 Q 280 580 460 640 T 820 640 Q 1000 580 1180 640 T 1540 640" />
          <circle cx="380" cy="640" r="80" />
          <circle cx="1100" cy="640" r="80" />
          <path d="M 380 640 L 540 500 L 720 640" />
          <path d="M 720 640 L 900 500 L 1100 640" />
          <path d="M 540 500 L 580 460" />
          <path d="M 900 500 L 940 460" />
        </g>
      </svg>

      {/* Header */}
      <header className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-10 pt-6 md:pt-8 flex items-start justify-between gap-6 flex-wrap">
        <Link
          href="/"
          data-hero-fade
          className="script text-terracotta text-6xl md:text-7xl leading-none"
        >
          wit lof
        </Link>
        <div
          data-hero-fade
          className="flex flex-wrap items-start gap-5 md:gap-8"
        >
          <div className="hidden md:flex flex-col items-center">
            <span className="caps-sm text-koffie">Keuken</span>
            <span className="italic-bold text-koffie-soft text-sm mt-1">
              11:00 – 20:00
            </span>
          </div>
          <div className="hidden md:flex flex-col items-center">
            <span className="caps-sm text-koffie">Bezorgen</span>
            <span className="italic-bold text-koffie-soft text-sm mt-1">
              17:00 – 20:30
            </span>
          </div>
          <Link
            href="/menu"
            className="hidden md:flex caps-sm items-center bg-koffie hover:bg-terracotta text-creme px-5 py-2.5 rounded-full transition-colors"
          >
            Menu
          </Link>
          <Link
            href="/zakelijk"
            className="hidden md:flex caps-sm items-center text-koffie hover:text-terracotta px-2 py-2.5 transition-colors"
          >
            Zakelijk
          </Link>
          <Link
            href="/menu"
            className="flex caps-sm items-center bg-terracotta hover:bg-terracotta-deep text-creme px-5 py-2.5 rounded-full transition-colors"
          >
            Bestellen
          </Link>
        </div>
      </header>

      {/* Giant food-clipped type */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-2 md:px-6 py-6 md:py-10">
        <div
          data-hero-fade
          ref={letterRef}
          className="display food-clip w-full text-center select-none"
          style={{
            fontSize: "clamp(8rem, 28vw, 24rem)",
            letterSpacing: "0.01em",
            backgroundImage: foodInLetter?.image
              ? `url(${foodInLetter.image})`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            lineHeight: "0.85",
          }}
        >
          WIT
          <span className="block text-terracotta text-[0.4em] leading-none -my-[0.1em]">
            ♥
          </span>
          LOF
        </div>
      </div>

      {/* Footer of hero — tagline + welcome */}
      <div
        data-hero-fade
        className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-10 pb-8 md:pb-12 flex flex-wrap gap-6 md:gap-14 items-end justify-between"
      >
        <div className="italic-bold text-koffie text-2xl md:text-[clamp(1.8rem,2.4vw,2.6rem)] leading-[1.1] max-w-xl">
          Gezonde gerechten
          <br />
          met liefde bereid{" "}
          <span className="text-terracotta not-italic">—</span> bezorgd
          <br />
          op de fiets in Amersfoort.
        </div>
        <div className="max-w-sm">
          <p className="text-koffie-soft text-sm md:text-base leading-relaxed">
            Vers uit eigen keuken. Online bestellen, razendsnel thuisbezorgd
            op onze elektrische fietsen. Kom langs aan de Kamp of laat ons
            naar u toe fietsen.
          </p>
          <p className="italic-bold text-koffie mt-3 text-lg">Welkom!</p>
        </div>
      </div>
    </section>
  );
}
