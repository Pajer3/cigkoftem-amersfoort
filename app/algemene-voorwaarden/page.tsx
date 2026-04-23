export const metadata = { title: "Voorwaarden — wit lof" };

export default function Voorwaarden() {
  return (
    <section className="pt-24 md:pt-28 pb-24 px-6 md:px-10 max-w-3xl mx-auto">
      <div className="script text-terracotta text-3xl">voorwaarden</div>
      <h1 className="italic-bold text-koffie text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] mt-3">
        Algemene voorwaarden
      </h1>
      <div className="mt-10 space-y-5 text-koffie-soft leading-relaxed">
        <p>
          Op alle bestellingen en cateringopdrachten zijn onze algemene
          voorwaarden van toepassing. Volledige versie op aanvraag.
        </p>
        <p>
          Bezorgbestellingen zijn definitief zodra betaald (iDEAL of bank).
          Afhaal-bestellingen worden een dag van tevoren bevestigd.
        </p>
        <p>
          Zakelijke catering: aparte schriftelijke bevestiging met offerte en
          betalingsvoorwaarden. Annulering tot 48 uur van tevoren kosteloos.
        </p>
      </div>
    </section>
  );
}
