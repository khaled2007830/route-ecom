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
    <div className='w-[100%] h-[420px] bg-gray-200 flex items-center justify-center'>
       <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{ delay: 1500}}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide><Image src={Img1} alt='img1' className='w-full h-[100%] object-cover' /></SwiperSlide>
      <SwiperSlide><Image src={Img2} alt='img2' className='w-full h-[100%] object-cover' /></SwiperSlide>
    </Swiper>
    </div>

   
  )
}
