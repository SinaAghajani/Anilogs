import Image from "next/image";

export default function AnimalGallery({ images }: { images: string[] }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16">
      <h2 className="mb-8 text-3xl font-bold">تصاویر بیشتر</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {images.map((img) => (
          <div key={img} className="relative h-80 overflow-hidden rounded-xl">
            <Image src={img} alt="animal" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
