import WildHero from "@/components/wild/WildHero";
import ArticleGrid from "@/components/wild/ArticleGrid";
import PopularAnimals from "@/components/wild/PopularAnimals";
import FAQ from "@/components/wild/FAQ";
import Newsletter from "@/components/wild/Newsletter";

export const metadata = {
  title: "حیوانات وحشی | دنیای حیوانات",
  description:
    "معرفی حیوانات وحشی، زندگی، رفتار، زیستگاه و ویژگی‌های شگفت انگیز جانوران طبیعت.",
};

export default function WildAnimalsPage() {
  return (
    <main dir="rtl">
      <WildHero />

      <ArticleGrid />

      <PopularAnimals />

      <FAQ />

      <Newsletter />
    </main>
  );
}
