import Link from "next/link";
import { HOURS, RESTAURANT } from "@/lib/data";

export const metadata = {
  title: "Locatie — Çiğköftem Amersfoort",
  description: "Bezoek ons aan de Van Randwijcklaan 18 in Amersfoort. Openingstijden, bereikbaarheid, parkeren.",
};

export default function LocatiePage() {
  return (
    <>
      <section className="bg-cream pt-32 md:pt-40 pb-20">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-rood mb-5">Bezoek ons</div>
          <h1 className="display text-[clamp(3rem,8vw,7rem)] leading-[0.9] max-w-4xl">
            Van Randwijcklaan{" "}
            <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
              achttien.
            </span>
          </h1>
          <p className="mt-7 text-ink-soft text-lg max-w-2xl">
            Aan de westkant van Amersfoort, makkelijk te bereiken vanaf de A28.
            Gratis parkeren voor de deur.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 relative aspect-[16/10] rounded-3xl overflow-hidden border border-line bg-cream-warm">
            <iframe
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${RESTAURANT.geo.lng - 0.005},${RESTAURANT.geo.lat - 0.003},${RESTAURANT.geo.lng + 0.005},${RESTAURANT.geo.lat + 0.003}&layer=mapnik&marker=${RESTAURANT.geo.lat},${RESTAURANT.geo.lng}`}
              className="absolute inset-0 w-full h-full"
              title="Kaart"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-paper border border-line rounded-3xl p-7">
              <div className="caps-sm text-rood mb-4">Adres</div>
              <div className="display text-2xl mb-1">Çiğköftem Amersfoort</div>
              <div className="text-ink-soft mb-1">Van Randwijcklaan 18</div>
              <div className="text-ink-soft mb-5">3814 AL Amersfoort</div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Van+Randwijcklaan+18+3814AL+Amersfoort"
                target="_blank"
                rel="noopener"
                className="caps-sm inline-flex items-center gap-2 text-ink hover:text-rood transition"
              >
                Routebeschrijving →
              </a>
            </div>

            <div className="bg-paper border border-line rounded-3xl p-7">
              <div className="caps-sm text-rood mb-4">Bel ons</div>
              <a href="tel:0334756715" className="display text-2xl text-ink hover:text-rood transition">
                033 475 6715
              </a>
            </div>

            <div className="bg-ink text-cream rounded-3xl p-7">
              <div className="caps-sm text-rood-glow mb-4">Openingstijden</div>
              <div className="space-y-2.5">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm pb-2 border-b border-cream/10 last:border-0">
                    <span className="text-cream/70">{h.day}</span>
                    <span className="mono text-cream font-medium">{h.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-rood text-cream py-20 md:py-28">
        <div className="max-w-[1000px] mx-auto px-6 md:px-10 text-center">
          <h2 className="display text-[clamp(2.4rem,6vw,5rem)] leading-[0.95]">
            Liever thuis?
            <br />
            <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>
              We bezorgen.
            </span>
          </h2>
          <p className="mt-6 text-cream/80 max-w-xl mx-auto">
            Online bestellen kan elke dag van 13:15 tot 22:00. Gemiddelde
            bezorgtijd in Amersfoort: 35 minuten.
          </p>
          <Link
            href="/menu"
            className="mt-10 inline-flex items-center gap-2 caps bg-cream text-rood-deep hover:bg-saffraan hover:text-ink px-7 py-4 rounded-full transition"
          >
            Bestel online →
          </Link>
        </div>
      </section>
    </>
  );
}
