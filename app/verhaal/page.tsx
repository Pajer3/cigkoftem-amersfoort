import Image from "next/image";
import Link from "next/link";
import Story from "@/components/Story";

export const metadata = {
  title: "Verhaal — Çiğköftem Amersfoort",
  description: "Çiğköfte komt uit Şanlıurfa. Ons verhaal: de traditie, het ambacht, het rolletje.",
};

export default function VerhaalPage() {
  return (
    <>
      <section className="bg-cream pt-32 md:pt-40 pb-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="caps-sm text-rood mb-5">Verhaal</div>
          <h1 className="display text-[clamp(3rem,8vw,7rem)] leading-[0.9] max-w-4xl">
            Geboren in <span className="display-italic font-normal" style={{ fontFamily: "var(--font-serif-family)" }}>Şanlıurfa</span>.
            Gerold in Amersfoort.
          </h1>
          <p className="mt-8 text-ink-soft text-lg md:text-xl leading-relaxed max-w-2xl">
            Çiğköfte is geen nieuw gerecht — het is een eeuwenoude traditie uit
            Zuidoost-Turkije. Bulgur, tomatenpasta, paprikakruiden, granaatappel
            en uren handenwerk. Wij brengen die smaak — onveranderd — naar
            Amersfoort.
          </p>
        </div>
      </section>

      <section className="bg-cream pb-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] bg-rood-deep rounded-3xl overflow-hidden">
            <Image
              src="/assets/menu/65b6a8af7e46a_Cigkoftem_famillie_pakket.png"
              alt="Familie pakket"
              fill
              className="object-contain p-8"
            />
          </div>
          <div className="relative aspect-[4/5] bg-rood rounded-3xl overflow-hidden">
            <Image
              src="/assets/menu/65b6a8c4b51b6_Cigkoftem_Pakket.png"
              alt="Pakket"
              fill
              className="object-contain p-8"
            />
          </div>
        </div>
      </section>

      <Story />

      <section className="bg-cream py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6 md:px-10 text-center">
          <h2 className="display text-[clamp(2rem,5vw,4rem)] leading-[0.96]">
            Geen vlees. Geen compromis.
            <br />
            <span className="display-italic font-normal text-rood" style={{ fontFamily: "var(--font-serif-family)" }}>
              Alleen smaak.
            </span>
          </h2>
          <p className="mt-7 text-ink-soft text-lg leading-relaxed">
            Çiğköfte was vroeger met rauw vlees. Vandaag — en bij ons — is het
            100% plantaardig. Halal, vegan, lactosevrij en vrij van conserveringsmiddelen.
            Niemand mist de rest.
          </p>
          <Link
            href="/menu"
            className="mt-10 inline-flex items-center gap-2 caps bg-rood hover:bg-rood-deep text-cream px-7 py-4 rounded-full transition"
          >
            Bekijk het menu →
          </Link>
        </div>
      </section>
    </>
  );
}
