import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

export default function PocoSwiperEra() {
  const swiperRef = useRef(null);

  return (
    <div className="relative pb-15 bg-[#34353B]">
      <div className="flex items-center justify-between px-8 py-6 bg-[#34353B] pb-12">
        <div></div>
        <h2 className="text-[30px] font-bold text-white">Explore POCO</h2>
        <div className="flex gap-4">
          <button 
            onClick={() => swiperRef.current?.swiper?.slidePrev()}
            className="w-10 h-10 bg-gray-50 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button 
            onClick={() => swiperRef.current?.swiper?.slideNext()}
            className="w-10 h-10 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      <Swiper
        ref={swiperRef}
        loop={true}
        navigation={false}
        modules={[Pagination, Navigation]}
        className="mySwiper w-full h-[480px] bg-[#34353B] "
        spaceBetween={28}
        slidesPerView="auto"
        centeredSlides={true}
        grabCursor={true}
      >
        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-[#3A3B42] !rounded-t-lg  overflow-hidden">
          <img 
            src="/assets/dataimg/pocoswiper01.webp" 
            alt="Swiper 1" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-white font-bold  mb-[6px] mt-8">POCO Carnival | POCO Lab</h4>
          <p className="text-base text-white w-[80%] mx-auto">Welcome to the POCO Lab - where each phone meets its perfect match.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-[#3A3B42] !rounded-t-lg  overflow-hidden">
          <img 
            src="/assets/dataimg/pocoswiper02.webp" 
            alt="Swiper 2" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-white font-bold [6px] mt-8">POCO F7 Series Lunch Event | Ultrapower Unleashed</h4>
          <p className="text-base text-white w-[80%] mx-auto">From power to precision, it's flawless in every way. Meet our star #POCOF7Series, where hardcore performance meets all-roun....</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-[#3A3B42] !rounded-t-lg  overflow-hidden">
          <img 
            src="/assets/dataimg/pocoswiper03.webp" 
            alt="Swiper 3" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-white font-bold [6px] mt-8">POCO F7 Ultra | Zoom, Focus, Capture!</h4>
          <p className="text-base text-white w-[80%] mx-auto">Ready to elevate your photography game? Introducing the Floating Telephoto Lens on POCO F7 Ultra.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-[#3A3B42] !rounded-t-lg  overflow-hidden">
          <img 
            src="/assets/dataimg/pocoswiper04.webp" 
            alt="Swiper 4" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-white font-bold [6px] mt-8">POCO X7 Series </h4>
          <p className="text-base text-white w-[80%] mx-auto">Discover the powerful specs and impressive upgrades here.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-[#3A3B42] !rounded-t-lg  overflow-hidden">
          <img 
            src="/assets/dataimg/pocoswiper05.webp" 
            alt="Swiper 5" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-white font-bold [6px] mt-8">POCO F7 | Watch how POCO F7 rewrite the rules</h4>
          <p className="text-base text-white w-[80%] mx-auto">Ready to level up? The #POCOF7 is here to redefine speed and power!</p>
        </SwiperSlide>

      </Swiper>
    </div>
  );
}