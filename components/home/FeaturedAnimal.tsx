import Image from "next/image";
import Link from "next/link";

export default function FeaturedAnimal() {
  return (
    <section
      dir="rtl"
      className="
        mx-auto
        max-w-5xl
        px-5
        py-16
      "
    >
      <div
        className="
          overflow-hidden
          rounded-3xl
          bg-green-100
          shadow-lg
          md:flex
        "
      >
        <div
          className="
            relative
            h-80
            md:h-auto
            md:w-1/2
          "
        >
          <Image
            src="/images/panda.jpg"
            alt="پاندای دوست داشتنی"
            fill
            className="object-cover"
          />
        </div>

        <div
          className="
            flex
            flex-col
            justify-center
            p-8
            md:w-1/2
          "
        >
          <span
            className="
              mb-4
              w-fit
              rounded-full
              bg-orange-500
              px-4
              py-2
              text-sm
              font-bold
              text-white
            "
          >
            🐾 حیوان هفته
          </span>

          <h2
            className="
              text-4xl
              font-black
              text-green-800
            "
          >
            پاندای غول پیکر
          </h2>

          <p
            className="
              mt-5
              leading-9
              text-zinc-700
            "
          >
            پانداها یکی از دوست داشتنی‌ترین حیوانات جهان هستند. آن‌ها بیشتر عمر
            خود را به خوردن بامبو و استراحت می‌گذرانند و نماد حفاظت از طبیعت
            هستند.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3 text-center">
              <span className="block text-xl">🌎</span>
              زیستگاه: چین
            </div>

            <div className="rounded-xl bg-white p-3 text-center">
              <span className="block text-xl">🎋</span>
              غذا: بامبو
            </div>
          </div>

          <Link
            href="/wild-animals/panda"
            className="
              mt-7
              w-fit
              rounded-xl
              bg-green-600
              px-6
              py-3
              font-bold
              text-white
              transition
              hover:bg-green-700
            "
          >
            بیشتر بدانید 🐼
          </Link>
        </div>
      </div>
    </section>
  );
}
