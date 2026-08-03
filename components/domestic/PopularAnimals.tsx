const animals = ["🐎 اسب", "🐕 سگ", "🐈 گربه", "🐄 گاو", "🐑 گوسفند", "🐔 مرغ"];

export default function PopularAnimals() {
  return (
    <section className="bg-zinc-100 py-16">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="mb-8 text-3xl font-bold">محبوب‌ترین حیوانات اهلی</h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-6">
          {animals.map((item) => (
            <div
              key={item}
              className="rounded-xl bg-white p-5 text-center text-lg shadow"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
