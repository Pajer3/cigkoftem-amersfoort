import Hero from "@/components/Hero";
import FeatureDishes from "@/components/FeatureDishes";
import CategoryTiles from "@/components/CategoryTiles";
import FietsStory from "@/components/FietsStory";
import Reviews from "@/components/Reviews";
import VisitStrip from "@/components/VisitStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureDishes />
      <CategoryTiles />
      <FietsStory />
      <Reviews />
      <VisitStrip />
    </>
  );
}
