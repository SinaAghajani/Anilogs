"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

interface Slide {
  title: string;
  description: string;
  image: string;
}

interface Props {
  slides: Slide[];
}

export default function CategoryHeroSlider({ slides }: Props) {
  return (
    <section className="overflow-hidden rounded-3xl shadow-2xl">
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
        className="h-[450px] md:h-[550px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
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
                <div className="max-w-3xl px-5">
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
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
