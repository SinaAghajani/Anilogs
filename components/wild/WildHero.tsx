import CategoryHeroSlider from "@/components/animal/CategoryHeroSlider";

const slides = [
  {
    title: "دنیای حیوانات وحشی",
    description: "سفر به قلب طبیعت و شناخت موجودات شگفت انگیز زمین.",
    image: "/images/wild-1.jpg",
  },

  {
    title: "قدرت و زیبایی طبیعت",
    description: "شیرها، ببرها، فیل‌ها و دیگر شگفتی‌های حیات وحش.",
    image: "/images/wild-2.jpg",
  },
];

export default function WildHero() {
  return <CategoryHeroSlider slides={slides} />;
}
