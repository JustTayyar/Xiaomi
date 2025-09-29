import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import ButtonN2 from './ButtonN2';

export default function PocoSwiper() {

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
          style={{ backgroundImage: 'url(/assets/dataimg/pocoswiper1.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 z-10 w-[520px] h-[274.6px]">
            <img 
              src="/assets/dataimg/m7.svg" 
              alt="" 
              className="w-auto mb-2" 
            />
            <h2 className="text-[24px] font-bold mb-6 text-[#191919]">Massive 7000mAh (typ) battery</h2>
            <p className="text-[20px]  text-[#191919] mb-14">Immersive 6.9" FHD+ display Powerful Snapdragon 685</p>
            <ButtonN2 />
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/pocoswiper2.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/f7.svg" alt="" className="w-auto mb-6" />
            <h2 className="text-[24px] font-bold mb-6 text-white">Super Speed Unleashed</h2>
            <p className="text-[20px]  text-white mb-14">Flagship Snapdragon 8s Gen 4 Massive 6500mAh (typ) battery</p>
             <ButtonN2 />
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/pocoswiper3.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/f7ultra.svg" alt="" className="w-auto mb-6" />
            <h2 className="text-[24px] font-bold mb-6 text-white">Ultrapower Unleashed</h2>
            <p className="text-[20px] mb-14 text-white">Flagship Sanpdragon 8 Elite VisionBoost D7 Chipset</p>
            <ButtonN2 />
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/pocoswiper4.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/f7pro.svg" alt="" className="w-auto mb-6" />
            <h2 className="text-[24px] font-bold mb-6 text-white">Ultrapower Unleashed</h2>
            <p className="text-[20px] mb-14 text-white">Flagship Sanpdragon 8 Gen 3 Massive 6000mAh (typ) battery</p>
            <ButtonN2 />
          </div>
        </SwiperSlide>

        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/pocoswiper5.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/x7pro.svg" alt="" className="w-auto mb-6" />
            <h2 className="text-[24px] font-bold mb-6 text-black">Full Speed ahead</h2>
            <p className="text-[20px] mb-14 text-black">Flagship Dimensity 8400-Ultra 6000mAh (typ) battery with 90W HyperCharge</p>
            <ButtonN2 />
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
}
