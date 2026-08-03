"use client";

import { useState } from "react";
import Link from "next/link";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div dir="rtl" className="relative z-[999]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="
          rounded-xl
          bg-green-100
          px-3
          py-2
          text-xl
          text-green-700
        "
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div
          className="
            absolute
            right-0
            top-14
            z-[999]
            w-64
            rounded-3xl
            border
            border-green-100
            bg-white
            p-5
            shadow-2xl
          "
        >
          <nav
            className="
              flex
              flex-col
              gap-4
              text-sm
              font-bold
            "
          >
            <Link href="/" onClick={() => setOpen(false)}>
              🏠 خانه
            </Link>

            <Link href="/blog" onClick={() => setOpen(false)}>
              📰 بلاگ
            </Link>

            <Link href="/about" onClick={() => setOpen(false)}>
              📖 درباره ما
            </Link>

            <Link href="/contact" onClick={() => setOpen(false)}>
              ✉️ تماس باما
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
