import Link from "next/link";

const HOURS = [
  ["Maandag", "Gesloten"],
  ["Dinsdag — Vrijdag", "13:15 — 22:00"],
  ["Zaterdag", "13:15 — 22:00"],
  ["Zondag", "13:15 — 22:00"],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/85 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-cream/10">
          <div className="lg:col-span-5">
            <h2 className="display text-cream text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">
              Vers gerold.
              <br />
              <span className="text-rood-glow display-italic">Vandaag bezorgd.</span>
            </h2>
            <p className="mt-6 text-cream/70 max-w-md">
              Çiğköftem Amersfoort — de authentieke smaak van Şanlıurfa, vers gerold
              op de Van Randwijcklaan. Geen vlees, geen gedoe, alleen smaak.
            </p>
            <Link
              href="/menu"
              className="mt-7 inline-flex items-center gap-2 caps bg-rood hover:bg-rood-glow text-cream px-6 py-3 rounded-full transition"
            >
              Bestel direct →
            </Link>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <div className="caps-sm text-cream/50 mb-5">Bezoek</div>
            <div className="text-cream space-y-1">
              <div className="font-medium">Çiğköftem Amersfoort</div>
              <div className="text-cream/65">Van Randwijcklaan 18</div>
              <div className="text-cream/65">3814 AL Amersfoort</div>
              <a href="tel:0334756715" className="text-cream/65 hover:text-rood-glow transition mt-2 inline-block">
                033 475 6715
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="caps-sm text-cream/50 mb-5">Openingstijden</div>
            <div className="space-y-1.5 text-sm">
              {HOURS.map(([d, t]) => (
                <div key={d} className="flex justify-between gap-3">
                  <span className="text-cream/60">{d}</span>
                  <span className="mono text-cream">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 pt-8 caps-sm text-cream/45">
          <div>© {new Date().getFullYear()} Çiğköftem Amersfoort</div>
          <div className="flex gap-6">
            <Link href="/menu" className="hover:text-cream transition">Menu</Link>
            <Link href="/verhaal" className="hover:text-cream transition">Verhaal</Link>
            <Link href="/locatie" className="hover:text-cream transition">Locatie</Link>
          </div>
          <div>
            Site door{" "}
            <a href="https://syntarie.com" className="hover:text-cream transition underline-offset-2 hover:underline">
              Syntarie
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
