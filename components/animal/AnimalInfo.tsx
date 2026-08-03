export default function AnimalInfo({ animal }: any) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <p className="text-lg leading-10 text-zinc-700">{animal.description}</p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-xl bg-zinc-100 p-5">
          🌍 زیستگاه
          <br />
          {animal.habitat}
        </div>

        <div className="rounded-xl bg-zinc-100 p-5">
          🍖 تغذیه
          <br />
          {animal.food}
        </div>

        <div className="rounded-xl bg-zinc-100 p-5">
          ⏳ طول عمر
          <br />
          {animal.lifespan}
        </div>
      </div>
    </section>
  );
}
