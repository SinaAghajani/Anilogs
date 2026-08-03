import Image from "next/image";

export default function AnimalHero({ animal }: any) {
  return (
    <section className="relative h-[500px]">
      <Image
        src={animal.image}
        alt={animal.name}
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-6xl font-black">{animal.name}</h1>

          <p className="mt-5 text-xl">نام علمی: {animal.scientificName}</p>
        </div>
      </div>
    </section>
  );
}
