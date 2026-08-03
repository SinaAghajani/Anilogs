"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    title: "خانه",
    href: "/",
  },
  {
    title: "حیوانات اهلی",
    href: "/domestic-animals",
  },
  {
    title: "حیوانات وحشی",
    href: "/wild-animals",
  },
  {
    title: "بلاگ",
    href: "/blog",
  },
  {
    title: "درباره‌ما",
    href: "/about",
  },
  {
    title: "تماس‌با‌ما",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-6 text-sm">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`
transition
${pathname === link.href ? "text-green-600 font-bold" : "hover:text-green-600"}
`}
        >
          {link.title}
        </Link>
      ))}
    </nav>
  );
}
