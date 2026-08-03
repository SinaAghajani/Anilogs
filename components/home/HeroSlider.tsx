"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    title: "دنیای شگفت انگیز حیوانات",
    description:
      "با موجودات دوست داشتنی زمین آشنا شو؛ از حیوانات اهلی تا شگفتی‌های حیات وحش.",
    image: "/images/home-slider/hero-lion.jpg",
  },

  {
    title: "دوستان کوچک انسان",
    description: "با سگ‌ها، گربه‌ها و دیگر حیوانات اهلی بیشتر آشنا شوید.",
    image: "/images/home-slider/hero-cat.jpg",
  },

  {
    title: "ماجراجویی در طبیعت",
    description: "زندگی شیرها، فیل‌ها، ببرها و دیگر حیوانات وحشی را کشف کنید.",
    image: "/images/home-slider/hero-elephant.jpg",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative overflow-hidden rounded-3xl shadow-2xl">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        loop
        className="h-[450px] md:h-[600px] overflow-hidden rounded-3xl"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-[600px] overflow-hidden rounded-3xl">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/40" />

              <div
                className="
    absolute
    inset-0
    flex
    items-end
    justify-center
    pb-16
    text-center
    text-white
    md:pb-20
  "
              >
                <div className="max-w-2xl px-5">
                  <h1
                    className="
        text-3xl
        font-black
        drop-shadow-lg
        md:text-5xl
      "
                  >
                    {slide.title}
                  </h1>

                  <p
                    className="
        mt-4
        text-sm
        leading-7
        drop-shadow-lg
        md:text-lg
      "
                  >
                    {slide.description}
                  </p>

                  <Link
                    href="/blog"
                    className="
        mt-6
        inline-block
        rounded-2xl
        bg-orange-500
        px-6
        py-3
        text-sm
        font-bold
        transition
        hover:bg-orange-600
        md:px-8
        md:py-4
      "
                  >
                    شروع ماجراجویی 🐾
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
