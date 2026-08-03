"use client";

export default function Newsletter() {
  return (
    <section className="bg-green-800 py-16 text-center text-white">
      <h2 className="text-3xl font-bold">با دنیای حیات وحش همراه شوید</h2>

      <p className="mt-4">مطالب جدید درباره حیوانات و طبیعت را از دست ندهید.</p>

      <div className="mt-8">
        <input
          placeholder="ایمیل شما"
          className="
    rounded-lg
    border
    border-green-200
    bg-white
    px-5
    py-3
    text-black
    outline-none
    placeholder:text-zinc-400
    focus:border-green-500
    focus:ring-2
    focus:ring-green-200
  "
        />

        <button
          onClick={() =>
            alert("🐾 این بخش در حال حاضر نسخه دمو است و به زودی فعال می‌شود.")
          }
          className="
    mr-3
    rounded-lg
    bg-white
    px-6
    py-3
    text-green-800
    transition
    hover:bg-green-100
  "
        >
          عضویت
        </button>
      </div>
    </section>
  );
}
