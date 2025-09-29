import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import ButtonN1 from './ButtonN1';
import ButtonN3 from './ButtonN3';
import ButtonN4 from './ButtonN4';

export default function SmartHomeSwiper() {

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
        className="mySwiper h-[474px]"
      >
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/SmartS1.webp)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 z-10 w-[520px] h-[274.6px]">
            <img 
              src="/assets/dataimg/TV100Max.svg" 
              alt="" 
              className="w-auto mb-2" 
            />
            <p className="text-[20px]  text-white mb-14">View to the max</p>
            <ButtonN3/> 
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/SmartS2.webp)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <h2 className="text-[24px] font-bold mb-6 text-white">Xiaomi Robot Vacuum X20 Max</h2>
            <p className="text-[20px]  text-white mb-14">Expert cleaning, exceptionally smart</p>
            <ButtonN3/>
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/SmartS3.webp)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/AirFryer.svg" alt="" className="w-auto mb-6" />
            <p className="text-[24px] mb-12 text-black">Dual zones allow simultaneous cooking of main and side dishes</p>
            <ButtonN1/>
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/SmartS4.webp)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <img src="/assets/dataimg/Mijia3.5kw.svg" alt="" className="w-auto mb-6" />
            <p className="text-[20px] mb-14 text-white">Flagship Sanpdragon 8 Gen 3 Massive 6000mAh (typ) battery</p>
            <ButtonN3/>
          </div>
        </SwiperSlide>

        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/SmartS5.webp)' }}
        >
          <div className="absolute left-[50%] top-1/2 transform -translate-y-1/2 translate-x-[-50%] text-center z-10 w-[520px] h-[274.6px]">
            <h2 className="text-[42px] font-bold mb-6 text-black">3D showroom</h2>
            <p className="text-[24px] mb-14 text-black ">Virtual Experience of Smart Life</p>
            <ButtonN4/>
          </div>
        </SwiperSlide>

      </Swiper>
    </>
  );
}
