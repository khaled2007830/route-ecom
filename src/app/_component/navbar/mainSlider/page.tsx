"use client";
import React from 'react'
import Img1 from '../../../imag/Screenshot (267).png'
import Img2 from '../../../imag/Screenshot (268).png'
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';


export default function MainSlider() {
  return (
    <div className='w-full h-[250px] sm:h-[350px] md:h-[420px] bg-gray-200 flex items-center justify-center relative overflow-hidden'>
       <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop={true}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
      className="w-full h-full"
    >
      <SwiperSlide>
        <div className="relative w-full h-full">
          <Image 
            src={Img1} 
            alt='Nova Shop Banner 1' 
            fill
            className='object-cover' 
            priority
          />
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-full">
          <Image 
            src={Img2} 
            alt='Nova Shop Banner 2' 
            fill
            className='object-cover' 
          />
        </div>
      </SwiperSlide>
    </Swiper>
    </div>
  )
}
