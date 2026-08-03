import Link from "next/link";
import Image from "next/image";
import { animals } from "@/data/animals";

interface Props {
  category: "wild" | "domestic";
  currentSlug: string;
}

export default function RelatedAnimals({ category, currentSlug }: Props) {
  const relatedAnimals = animals
    .filter(
      (animal) => animal.category === category && animal.slug !== currentSlug,
    )
    .slice(0, 3);

  if (relatedAnimals.length === 0) {
    return null;
  }

  return (
    <section
      dir="rtl"
      className="
        mx-auto
        max-w-5xl
        px-5
        py-12
      "
    >
      <h2
        className="
          mb-8
          text-3xl
          font-black
          text-green-700
        "
      >
        🐾 حیوانات مرتبط
      </h2>

      <div
        className="
          grid
          gap-6
          md:grid-cols-3
        "
      >
        {relatedAnimals.map((animal) => (
          <Link
            key={animal.slug}
            href={
              category === "wild"
                ? `/wild-animals/${animal.slug}`
                : `/domestic-animals/${animal.slug}`
            }
            className="
              overflow-hidden
              rounded-3xl
              bg-white
              shadow-md
              transition
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            <div className="relative h-52">
              <Image
                src={animal.image}
                alt={animal.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-5">
              <h3
                className="
                  text-xl
                  font-bold
                  text-green-700
                "
              >
                {animal.name}
              </h3>

              <p
                className="
                  mt-2
                  line-clamp-2
                  text-sm
                  leading-7
                  text-zinc-600
                "
              >
                {animal.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
