import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "حیوانات اهلی",
    description:
      "با حیوانات اهلی مانند اسب، گاو، گوسفند، سگ، گربه و بسیاری دیگر آشنا شوید.",
    image: "/images/domestic.jpg",
    href: "/domestic-animals",
  },
  {
    title: "حیوانات وحشی",
    description:
      "دنیای شگفت‌انگیز شیر، ببر، گرگ، فیل، خرس و سایر حیوانات وحشی را کشف کنید.",
    image: "/images/wild.jpg",
    href: "/wild-animals",
  },
];

export default function CategoryCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold">دسته‌بندی حیوانات</h2>

        <p className="mt-4 text-zinc-600">
          برای شروع، یکی از دسته‌های زیر را انتخاب کنید.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.title}
            href={category.href}
            className="group overflow-hidden rounded-3xl shadow-lg transition hover:shadow-2xl"
          >
            <div className="relative h-96 overflow-hidden">
              <Image
                src={category.image}
                alt={category.title}
                fill
                priority={false}
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute bottom-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold">{category.title}</h3>

                <p className="mt-3 max-w-sm leading-8 text-zinc-200">
                  {category.description}
                </p>

                <span className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-3 font-medium transition group-hover:bg-emerald-700">
                  مشاهده مطالب
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
