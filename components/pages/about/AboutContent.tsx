export default function AboutContent() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <h1 className="text-5xl font-black">درباره AniLogs</h1>

      <p className="mt-8 text-lg leading-10 text-zinc-700">
        AniLogs یک وبلاگ تخصصی برای معرفی حیوانات اهلی و وحشی است. هدف ما ارائه
        اطلاعات جذاب و کاربردی درباره دنیای شگفت انگیز حیوانات، زیستگاه آن‌ها،
        ویژگی‌های رفتاری و نقش آن‌ها در طبیعت و زندگی انسان است.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-green-50 p-6">
          <h3 className="text-xl font-bold">🐾 معرفی حیوانات</h3>

          <p className="mt-3">شناخت گونه‌های مختلف جانوری</p>
        </div>

        <div className="rounded-xl bg-green-50 p-6">
          <h3 className="text-xl font-bold">🌍 آموزش و آگاهی</h3>

          <p className="mt-3">افزایش دانش درباره طبیعت</p>
        </div>

        <div className="rounded-xl bg-green-50 p-6">
          <h3 className="text-xl font-bold">❤️ حفاظت از حیوانات</h3>

          <p className="mt-3">ترویج احترام به موجودات زنده</p>
        </div>
      </div>
    </section>
  );
}
