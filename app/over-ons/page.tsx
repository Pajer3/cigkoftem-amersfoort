import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Over ons — wit lof" };

export default function OverOns() {
  return (
    <>
      <section className="pt-24 md:pt-28 pb-12 px-6 md:px-10 max-w-[1500px] mx-auto">
        <div className="script text-terracotta text-3xl md:text-4xl leading-none">
          het verhaal
        </div>
        <h1 className="italic-bold text-koffie text-[clamp(3rem,9vw,8rem)] leading-[0.95] mt-2">
          Gezond eten,
          <br />
          <span className="text-terracotta">zoals het hoort.</span>
        </h1>
      </section>

      <section className="px-6 md:px-10 max-w-[1500px] mx-auto pb-16 grid lg:grid-cols-12 gap-10 md:gap-16">
        <div className="lg:col-span-5 relative aspect-[3/4] rounded-sm overflow-hidden bg-roze-soft">
          <Image
            src="/assets/brand/keuken.jpg"
            alt="Wit Lof keuken"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-7 space-y-6 text-koffie-soft text-lg leading-relaxed">
          <p className="italic-bold text-koffie text-2xl md:text-3xl leading-snug">
            Wit lof startte in 2012 uit een simpele frustratie: gezond eten aan
            huis zou niet saai hoeven zijn.
          </p>
          <p>
            Sinds die dag bereiden we elke werkdag verse maaltijden in onze
            eigen keuken aan de Kamp in Amersfoort. Vega, vegan, vlees — voor
            ieder wat wils. Het menu wisselt met de seizoenen.
          </p>
          <p>
            We kozen vanaf dag één voor <strong className="text-koffie">elektrische bezorgfietsen</strong>.
            Niet voor het marketingverhaal, maar omdat het simpelweg paste bij
            wie we willen zijn: lokaal, rustig, eerlijk.
          </p>
          <p>
            Naast de maaltijdbezorging aan huis verzorgen we zakelijke lunches
            en kleinschalige catering voor events. Kantoren in Amersfoort, van
            kleine teams tot 100+ medewerkers.
          </p>
          <p>
            Loop gerust een keer binnen aan de Kamp — ook gewoon voor een
            praatje over wat we vandaag in de pan hebben.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1500px] mx-auto py-16 border-t border-koffie/10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { k: "2012", v: "Begonnen" },
          { k: "100%", v: "Elektrisch bezorgd" },
          { k: "45+", v: "Gerechten" },
          { k: "5 ★", v: "Klantenoordeel" },
        ].map((s) => (
          <div key={s.k} className="border-t border-terracotta pt-5">
            <div className="italic-bold text-koffie text-4xl md:text-5xl">
              {s.k}
            </div>
            <div className="caps-sm text-koffie-soft mt-2">{s.v}</div>
          </div>
        ))}
      </section>

      <section className="px-6 md:px-10 max-w-[1500px] mx-auto py-16 text-center">
        <Link
          href="/menu"
          className="caps-sm bg-terracotta hover:bg-terracotta-deep text-creme px-7 py-3.5 rounded-full transition"
        >
          Bestel een maaltijd →
        </Link>
      </section>
    </>
  );
}
