import MenuGrid from "@/components/MenuGrid";
import StickyCart from "@/components/StickyCart";

export const metadata = {
  title: "Menu — wit lof Amersfoort",
  description:
    "Verse maaltijden, stamppot, desserts en dranken. Online bestellen en vandaag nog aan huis bezorgd.",
};

export default async function MenuPage(props: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await props.searchParams;

  return (
    <>
      <section className="pt-24 md:pt-28 pb-8 md:pb-10 px-6 md:px-10 max-w-[1500px] mx-auto">
        <div className="script text-terracotta text-3xl md:text-4xl leading-none">
          ons menu
        </div>
        <h1 className="italic-bold text-koffie text-[clamp(3rem,9vw,8rem)] leading-[0.95] mt-2">
          Vandaag op tafel.
        </h1>
        <p className="mt-5 text-koffie-soft text-lg max-w-2xl leading-relaxed">
          Kies wat u zin in heeft — we bereiden het vers en fietsen het uw
          kant op.
        </p>
      </section>
      <MenuGrid initialCategory={category} />
      <StickyCart />
    </>
  );
}
