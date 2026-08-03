import Image from "next/image";

interface Props {
  title: string;
  description: string;
  image: string
}

export default function AnimalCard({ title, description, image }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-60">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      <div className="p-5">
        <h3 className="text-2xl font-bold">{title}</h3>

        <p className="mt-3 leading-8 text-zinc-600">{description}</p>
      </div>
    </div>
  );
}
