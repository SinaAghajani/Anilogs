import CategoryHeroSlider from "@/components/animal/CategoryHeroSlider";

const slides = [
  {
    title: "دنیای حیوانات اهلی",
    description:
      "با حیواناتی که هزاران سال در کنار انسان زندگی کرده‌اند آشنا شوید.",
    image: "/images/domestic/domestic-1.jpg",
  },

  {
    title: "دوستان کوچک انسان",
    description: "از سگ‌ها و گربه‌ها تا اسب‌ها و پرندگان خانگی.",
    image: "/images/domestic/domestic-2.jpg",
  },
];

export default function DomesticHero() {
  return <CategoryHeroSlider slides={slides} />;
}
