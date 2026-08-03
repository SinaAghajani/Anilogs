import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    title: "زندگی شگفت انگیز شیرها",
    description: "با رفتار، شکار، زندگی گروهی و زیستگاه شیرها آشنا شوید.",
    image: "/images/articerls/lion.jpg",
    href: "/wild-animals/lion",
    category: "حیوانات وحشی",
  },

  {
    title: "رازهای زندگی گربه‌ها",
    description: "شناخت ویژگی‌های رفتاری و عادات جالب گربه‌های خانگی.",
    image: "/images/articerls/cat.jpg",
    href: "/domestic-animals/cat",
    category: "حیوانات اهلی",
  },

  {
    title: "اسب؛ همراه قدیمی انسان",
    description: "تاریخچه، ویژگی‌ها و نقش اسب در زندگی انسان.",
    image: "/images/articerls/horse.jpg",
    href: "/domestic-animals/horse",
    category: "حیوانات اهلی",
  },
];

export default function LatestArticles() {
  return (
    <section dir="rtl" className="mx-auto max-w-5xl px-5 py-20">
      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-3xl font-black text-green-700">🐾 آخرین مقالات</h2>

        <Link
          href="/blog"
          className="font-bold text-orange-500 hover:text-orange-600"
        >
          مشاهده همه
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((article) => (
          <Link
            key={article.title}
            href={article.href}
            className="
                group
                overflow-hidden
                rounded-3xl
                border
                border-green-100
                bg-white
                shadow-md
                transition-all
                hover:-translate-y-2
                hover:shadow-xl
              "
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-110
                  "
              />

              <span
                className="
                    absolute
                    right-4
                    top-4
                    rounded-full
                    bg-orange-500
                    px-4
                    py-1
                    text-sm
                    font-bold
                    text-white
                  "
              >
                {article.category}
              </span>
            </div>

            <div className="p-5">
              <h3
                className="
                    text-xl
                    font-black
                    text-green-700
                    group-hover:text-orange-500
                  "
              >
                {article.title}
              </h3>

              <p className="mt-3 leading-8 text-zinc-600">
                {article.description}
              </p>

              <div className="mt-5 font-bold text-green-600">
                مطالعه مقاله ←
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
