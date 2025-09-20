"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Icategory } from "@/app/interface/categories.interface";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

export default function CategoriesSlider({ dataList }: any) {
  console.log(dataList);
  return (
    <div className="px-4 py-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">Shop by Category</h2>
      <Swiper
        className="my-4"
        modules={[Autoplay]}
        autoplay={{ delay: 2000 }}
        spaceBetween={10}
        slidesPerView={2}
        breakpoints={{
          480: {
            slidesPerView: 3,
            spaceBetween: 15,
          },
          640: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 5,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 25,
          },
          1280: {
            slidesPerView: 8,
            spaceBetween: 30,
          },
        }}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
      >
        {dataList.map((Category: Icategory) => (
          <SwiperSlide key={Category._id}>
            <div className="flex flex-col items-center space-y-2 p-2">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 mx-auto rounded-full overflow-hidden bg-gray-100">
                <Image
                  src={Category.image}
                  alt={Category.name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-center text-xs sm:text-sm font-medium text-gray-700 hover:text-black transition-colors">
                {Category.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
