import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PawDecorations from "@/components/ui/PawDecorations";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AniLogs | وبلاگ معرفی حیوانات",
  description: "وبلاگ معرفی حیوانات برای کودکان",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8FAF5]">
        <PawDecorations />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Header />

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
