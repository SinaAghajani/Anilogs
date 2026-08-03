import Link from "next/link";
import Navbar from "./Navbar";
import MobileMenu from "@/components/layout/MobileMenu";

export default function Header() {
  return (
    <header
      dir="rtl"
      className="
        sticky
        top-4
        z-[999]
        mx-4
        rounded-3xl
        border
        border-green-100
        bg-white/90
        shadow-md
        backdrop-blur
      "
    >
      <div
        className="
          mx-auto
          flex
          h-16
          max-w-5xl
          items-center
          justify-between
          px-5
        "
      >

        <Link
          href="/"
          className="
            text-xl
            font-black
            text-green-700
            transition
            hover:text-orange-500
          "
        >
          <span className="hidden sm:inline">
            🐾 AniLogs | وبلاگ معرفی حیوانات
          </span>

          <span className="sm:hidden">🐾 AniLogs</span>
        </Link>

        <div className="hidden md:block">
          <Navbar />
        </div>

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
