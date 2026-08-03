import AnimalCard from "./AnimalCard";

const articles = [
  {
    title: "اسب",
    description: "آشنایی با تاریخچه، ویژگی‌ها و نقش اسب در زندگی انسان.",
    image: "/images/domestic/horse.jpg",
  },

  {
    title: "سگ",
    description: "وفادارترین دوست انسان و ویژگی‌های رفتاری آن.",
    image: "/images/domestic/dog.jpg",
  },

  {
    title: "گربه",
    description: "زندگی، رفتار و ویژگی‌های گربه‌های خانگی.",
    image: "/images/domestic/cat.jpg",
  },
];

export default function ArticleGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <h2 className="mb-10 text-3xl font-bold">آخرین مطالب حیوانات اهلی</h2>

      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((animal) => (
          <AnimalCard key={animal.title} {...animal} />
        ))}
      </div>
    </section>
  );
}
