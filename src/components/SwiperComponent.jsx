import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation, Autoplay } from 'swiper/modules';

export default function SwiperComponent() {

  return (
    <>
      <style jsx>{`
        .mySwiper .swiper-button-next,
        .mySwiper .swiper-button-prev {
          color: transparent !important;
          width: 40px !important;
          height: 40px !important;
          background: rgb(209, 213, 219) !important;
          border-radius: 12px !important;
          padding: 8px !important;
          opacity: 0.5 !important;
          transition: opacity 0.3s ease !important;
        }
        .mySwiper .swiper-button-next:after,
        .mySwiper .swiper-button-prev:after {
          font-size: 16px !important;
          color: rgb(17, 24, 39) !important;
          font-weight: 600 !important;
        }
        .mySwiper .swiper-button-next:hover,
        .mySwiper .swiper-button-prev:hover {
          background: white !important;
          opacity:1 !important;
        }
      `}</style>
      <Swiper
        navigation={true}
        loop={true}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
        }}
        modules={[Pagination, Navigation, Autoplay]}
        className="mySwiper h-[600px]"
      >
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/swiper4.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 z-10 w-[520px] h-[274.6px]">
            <img 
              src="/assets/dataimg/Hyper15ultra.svg" 
              alt="" 
              className="w-auto mb-2 " 
            />
            <p className="text-[20px]  text-[#191919] mb-14">Lecia 1-inch, main 200MP telephoto</p>
            <a href="" className="text-white font-medium bg-black rounded-xl px-6 py-2 inline-block">Learn More</a>
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/swiper2.webp)' }}
        >
          <div className="absolute right-40 top-1/2 transform -translate-y-1/2 text-right z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/14+.svg" alt="" className="w-auto mb-6 " />
            <p className="text-[20px]  text-white mb-14">Meet Sand Gold</p>
            <a href="" className="text-black font-medium bg-white rounded-xl px-6 py-2 inline-block">Learn More</a>
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/swiper3.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/ipad7.svg" alt="" className="w-auto mb-6" />
            <h3 className="text-[24px] font-bold mb-4 text-white">Focus your flow</h3>
            <p className="text-[20px] mb-14 text-white">3.2k 144Hz crystal-clear display Seamless desktop-like experience</p>
            <a href="" className="text-black font-medium bg-white rounded-xl px-6 py-2 inline-block">Learn More</a>
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/swiper1.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/SmartBand.svg" alt="" className="w-auto mb-6" />
            <h2 className="text-[24px] font-bold mb-6 text-[#191919]">Fit in style</h2>
            <p className="text-[20px] mb-14 text-[#191919]">1.72" AMOLED display with symmetrical ultra-thin bezels</p>
            <a href="" className="text-white font-medium bg-black rounded-xl px-6 py-2 inline-block">Learn More</a>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
}