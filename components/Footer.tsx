import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 bg-koffie text-creme">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-16 md:py-20 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="script text-terracotta text-6xl md:text-7xl leading-none">
            wit lof
          </div>
          <p className="mt-6 max-w-sm text-creme/80 leading-relaxed">
            Gezonde gerechten met liefde bereid. Bezorgd op elektrische fiets
            door heel Amersfoort en omstreken.
          </p>
          <div className="mt-8 caps-sm text-boter">
            ★ 5.0 · Gewaardeerd door onze vaste klanten
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="caps-sm text-boter mb-4">Bezoek</div>
          <address className="not-italic leading-relaxed">
            Kamp 5
            <br />
            3811 AM Amersfoort
          </address>
          <div className="mt-5 caps-sm text-boter">Openingstijden</div>
          <div className="mt-1 text-creme/80 text-sm leading-relaxed">
            Ma–Vr 11:00–20:00
            <br />
            Za &amp; Zo gesloten
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="caps-sm text-boter mb-4">Contact &amp; bestel</div>
          <ul className="space-y-2">
            <li>
              <Link href="/menu" className="hover:text-boter transition">
                Menu bekijken &amp; bestellen →
              </Link>
            </li>
            <li>
              <Link href="/zakelijk" className="hover:text-boter transition">
                Zakelijk / catering offerte →
              </Link>
            </li>
            <li>
              <a
                href="mailto:info@wit-lof.com"
                className="hover:text-boter transition"
              >
                info@wit-lof.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-creme/15">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-6 flex flex-wrap gap-4 items-center justify-between text-xs text-creme/60">
          <div>© {new Date().getFullYear()} wit lof · Amersfoort · Sinds 2012</div>
          <div className="flex gap-6">
            <Link href="/disclaimer" className="hover:text-boter transition">
              Disclaimer
            </Link>
            <Link href="/algemene-voorwaarden" className="hover:text-boter transition">
              Voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
