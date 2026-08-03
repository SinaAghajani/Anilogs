import DomesticHero from "@/components/domestic/DomesticHero";
import ArticleGrid from "@/components/domestic/ArticleGrid";
import PopularAnimals from "@/components/domestic/PopularAnimals";
import FAQ from "@/components/domestic/FAQ";
import Newsletter from "@/components/domestic/Newsletter";

export const metadata = {
  title: "حیوانات اهلی | دنیای حیوانات",
  description:
    "معرفی حیوانات اهلی، ویژگی‌ها، نحوه زندگی و اطلاعات جذاب درباره حیواناتی که در کنار انسان زندگی می‌کنند.",
};

export default function DomesticAnimalsPage() {
  return (
    <main dir="rtl">
      <DomesticHero />

      <ArticleGrid />

      <PopularAnimals />

      <FAQ />

      <Newsletter />
    </main>
  );
}
