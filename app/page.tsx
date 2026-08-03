import HeroSlider from "@/components/home/HeroSlider";
import CategoryCards from "@/components/home/CategoryCards";
import LatestArticles from "@/components/home/LatestArticles";
import FeaturedAnimal from "@/components/home/FeaturedAnimal";

export default function Home() {
  return (
    <main dir="rtl">
      <HeroSlider />

      <CategoryCards />

      <LatestArticles />

      <FeaturedAnimal />
    </main>
  );
}
