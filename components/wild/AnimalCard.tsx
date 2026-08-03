import Image from "next/image";

interface Props {
  title: string;
  description: string;
  image: string;
}

export default function AnimalCard({ title, description, image }: Props) {
  return (
    <div
      className="
    group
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
      <div className="relative h-60">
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

      <div className="p-5">
        <h3
          className="
    text-2xl
    font-bold
    text-green-700
    transition
    group-hover:text-orange-500
  "
        >
          {title}
        </h3>

        <p className="mt-3 leading-8 text-zinc-600">{description}</p>
      </div>
    </div>
  );
}
