import AnimalCard from "./AnimalCard";

const animals = [
  {
    title: "شیر",
    description: "آشنایی با زندگی، رفتار اجتماعی و زیستگاه سلطان جنگل.",
    image: "/images/wild/lion.jpg",
  },

  {
    title: "ببر",
    description: "شناخت یکی از قدرتمندترین شکارچیان طبیعت.",
    image: "/images/wild/tiger.jpg",
  },

  {
    title: "گرگ",
    description: "بررسی زندگی گروهی و رفتارهای هوشمندانه گرگ‌ها.",
    image: "/images/wild/wolf.jpg",
  },
];

export default function ArticleGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <h2 className="mb-10 text-3xl font-bold">آخرین مطالب حیوانات وحشی</h2>

      <div className="grid gap-8 md:grid-cols-3">
        {animals.map((animal) => (
          <AnimalCard key={animal.title} {...animal} />
        ))}
      </div>
    </section>
  );
}
