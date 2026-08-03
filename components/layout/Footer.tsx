import Link from "next/link";

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="
        mx-4
        mb-4
        mt-20
        overflow-hidden
        rounded-3xl
        bg-green-900
        text-white
        shadow-xl
      "
    >

      <div
        className="
          mx-auto
          grid
          max-w-5xl
          gap-10
          px-5
          py-14
          md:grid-cols-4
        "
      >

        {/* معرفی سایت */}

        <div>

          <h2 className="text-2xl font-black">
            🐾 AniLogs
          </h2>


          <p
            className="
              mt-5
              leading-8
              text-green-100
            "
          >
            وبلاگ معرفی حیوانات اهلی و وحشی.
            جایی برای شناخت دنیای شگفت انگیز موجودات زنده.
          </p>


        </div>




        {/* لینک های سایت */}

        <div>

          <h3 className="mb-5 text-xl font-bold">
            دسترسی سریع
          </h3>


          <ul className="space-y-3 text-green-100">


            <li>
              <Link
                href="/"
                className="transition hover:text-orange-400"
              >
                خانه
              </Link>
            </li>


            <li>
              <Link
                href="/blog"
                className="transition hover:text-orange-400"
              >
                بلاگ
              </Link>
            </li>


            <li>
              <Link
                href="/about"
                className="transition hover:text-orange-400"
              >
                درباره ما
              </Link>
            </li>


            <li>
              <Link
                href="/contact"
                className="transition hover:text-orange-400"
              >
                تماس با ما
              </Link>
            </li>


          </ul>


        </div>





        {/* دسته بندی ها */}

        <div>

          <h3 className="mb-5 text-xl font-bold">
            حیوانات
          </h3>


          <ul className="space-y-3 text-green-100">


            <li>
              <Link
                href="/domestic-animals"
                className="transition hover:text-orange-400"
              >
                🐕 حیوانات اهلی
              </Link>
            </li>


            <li>
              <Link
                href="/wild-animals"
                className="transition hover:text-orange-400"
              >
                🦁 حیوانات وحشی
              </Link>
            </li>


            <li>
              <Link
                href="/blog"
                className="transition hover:text-orange-400"
              >
                📰 مقالات
              </Link>
            </li>


          </ul>


        </div>






        {/* ارتباط */}

        <div>

          <h3 className="mb-5 text-xl font-bold">
            ارتباط با ما
          </h3>



          <p className="leading-8 text-green-100">

            📧 ایمیل:
            <br />
            info@anilogs.com

          </p>



          <div className="mt-5 flex gap-3">


            <span
              className="
                rounded-full
                bg-green-700
                px-3
                py-2
                transition
                hover:bg-orange-500
              "
            >
              📷
            </span>


            <span
              className="
                rounded-full
                bg-green-700
                px-3
                py-2
                transition
                hover:bg-orange-500
              "
            >
              ▶️
            </span>


            <span
              className="
                rounded-full
                bg-green-700
                px-3
                py-2
                transition
                hover:bg-orange-500
              "
            >
              💬
            </span>


          </div>


        </div>


      </div>





      {/* پایین فوتر */}

      <div
        className="
          border-t
          border-green-700
          py-5
          text-center
          text-sm
          text-green-200
        "
      >
        © {new Date().getFullYear()} AniLogs | وبلاگ معرفی حیوانات، تمامی حقوق محفوظ است.
      </div>


    </footer>
  );
}