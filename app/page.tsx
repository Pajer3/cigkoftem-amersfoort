import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SignatureGrid from "@/components/SignatureGrid";
import Story from "@/components/Story";
import Reviews from "@/components/Reviews";
import VisitCTA from "@/components/VisitCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <SignatureGrid />
      <Story />
      <Reviews />
      <VisitCTA />
    </>
  );
}
