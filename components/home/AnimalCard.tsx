import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  image: string;
  href: string;
}

export default function AnimalCard({ title, description, image, href }: Props) {
  return (
    <Link
      href={href}
      className="
        group
        block
        overflow-hidden
        rounded-3xl
        border
        border-green-100
        bg-white
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-3
        hover:shadow-2xl
      "
    >
      {/* Image */}

      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="
            object-cover
            transition
            duration-500
            group-hover:scale-110
          "
        />
      </div>

      {/* Content */}

      <div className="p-6">
        <h3
          className="
            text-2xl
            font-black
            text-green-700
            transition
            group-hover:text-orange-500
          "
        >
          {title}
        </h3>

        <p className="mt-3 leading-8 text-zinc-600">{description}</p>

        <div
          className="
            mt-5
            inline-flex
            items-center
            gap-2
            font-bold
            text-green-600
          "
        >
          مشاهده بیشتر
          <span>←</span>
        </div>
      </div>
    </Link>
  );
}
