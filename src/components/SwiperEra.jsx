import React, { useRef} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation } from 'swiper/modules';

export default function SwiperEra() {
  const swiperRef = useRef(null);

  return (
    <div className="relative pb-15 bg-[#f7f7f7]">
      <div className="flex items-center justify-between px-8 py-6 bg-[#f7f7f7] pb-12">
        <div></div>
        <h2 className="text-4xl font-bold text-black">Explore Xiaomi</h2>
        <div className="flex gap-4">
          <button 
            onClick={() => swiperRef.current?.swiper?.slidePrev()}
            className="w-10 h-10 bg-gray-50 border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
          >
            <FaAngleLeft className="text-gray-600" />
          </button>
          <button 
            onClick={() => swiperRef.current?.swiper?.slideNext()}
            className="w-10 h-10 bg-white border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
          >
            <FaAngleRight className="text-gray-600" />
          </button>
        </div>
      </div>
      <Swiper
        ref={swiperRef}
        loop={true}
        navigation={false}
        modules={[Pagination, Navigation]}
        className="mySwiper w-full h-[480px] bg-[#f7f7f7] "
        spaceBetween={28}
        slidesPerView="auto"
        centeredSlides={true}
        grabCursor={true}
      >
        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper01.webp" 
            alt="Swiper 1" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold  mb-[6px] mt-8">Smarter vision starts here</h4>
          <p className="text-base text-black w-[80%] mx-auto">Imagine glass that think, adapt and immerse you - Xiaomi's first pair of AI glasses redefine daily living.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper02.webp" 
            alt="Swiper 2" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Redmi Note 14 Series shines in Sand Gold</h4>
          <p className="text-base text-black w-[80%] mx-auto">Curved lines and golden hues blend elagance and strength in every detail.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper03.webp" 
            alt="Swiper 3" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Free Spotify Premium is available now</h4>
          <p className="text-base text-black w-[80%] mx-auto">Come and check out the eligible devices and redeem your reward!</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper04.webp" 
            alt="Swiper 4" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Step inside Xiaomi YU7 design </h4>
          <p className="text-base text-black w-[80%] mx-auto">Discover Xiaomi YU7-from the designer's first sketch to the final masterprice.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper05.webp" 
            alt="Swiper 5" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Xiaomi Imagery Awards 2025</h4>
          <p className="text-base text-black w-[80%] mx-auto">Submit your best shots to win 10,000$!</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper06.webp" 
            alt="Swiper 6" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Run for one cause, health for all</h4>
          <p className="text-base text-black w-[80%] mx-auto">From 16 countries, 30,000 hearts beat for health.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper07.webp" 
            alt="Swiper 7" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Smart treats for them</h4>
          <p className="text-base text-black w-[80%] mx-auto">Come and celebrate International Cat Day with Xiaomi!</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper08.webp" 
            alt="Swiper 8" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">Xiaomi HyperOS 2</h4>
          <p className="text-base text-black w-[80%] mx-auto">Enhanced user experience and seamless smart connectivity demonstrate the upgrades.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper09.webp" 
            alt="Swiper 9" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">One band, all vibes </h4>
          <p className="text-base text-black w-[80%] mx-auto">From office charm to after-hours glam - Xiaomi Smart Band is your ultimate style companion.</p>
        </SwiperSlide>

        <SwiperSlide className="!w-[660px] h-[480px] text-center !bg-white !rounded-t-lg !rounded-r-lg overflow-hidden">
          <img 
            src="/assets/dataimg/swiper10.webp" 
            alt="Swiper 10" 
            className="w-full h-[330px] object-cover  mb-4"
          />
          <h4 className="text-lg text-[#191919] font-bold [6px] mt-8">How Xiaomi took on the world's toughest track</h4>
          <p className="text-base text-black w-[80%] mx-auto">Xiaomi SU7 Ultra proved itself at Nürburgring - with people, engineering and production-ready craft.</p>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
