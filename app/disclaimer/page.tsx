export const metadata = { title: "Disclaimer — wit lof" };

export default function Disclaimer() {
  return (
    <section className="pt-24 md:pt-28 pb-24 px-6 md:px-10 max-w-3xl mx-auto">
      <div className="script text-terracotta text-3xl">disclaimer</div>
      <h1 className="italic-bold text-koffie text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] mt-3">
        Disclaimer
      </h1>
      <div className="mt-10 space-y-5 text-koffie-soft leading-relaxed">
        <p>
          De informatie op deze website is met zorg samengesteld. wit lof
          aanvaardt geen aansprakelijkheid voor eventuele onjuistheden of
          onvolledigheden.
        </p>
        <p>
          Prijzen, openings- en bezorgtijden kunnen wijzigen. De dag-exacte
          menukaart in onze winkel is leidend.
        </p>
        <p>
          Bij allergieën of specifieke diëten: geef het aan bij het bestellen
          of bel ons vooraf op 033-xxxx-xxx.
        </p>
      </div>
    </section>
  );
}
