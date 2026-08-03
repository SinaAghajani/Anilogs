export default function ContactForm() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="mb-10 text-4xl font-bold">تماس با ما</h1>

      <form className="space-y-5">
        <input placeholder="نام شما" className="w-full rounded-lg border p-4" />

        <input placeholder="ایمیل" className="w-full rounded-lg border p-4" />

        <textarea
          placeholder="پیام شما"
          rows={6}
          className="w-full rounded-lg border p-4"
        />

        <button className="rounded-lg bg-green-600 px-8 py-3 text-white">
          ارسال پیام
        </button>
      </form>
    </section>
  );
}
