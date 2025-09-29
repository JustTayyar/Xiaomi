import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import ButtonN1 from './ButtonN1';
import ButtonN3 from './ButtonN3';

export default function LifestyleSwiper() {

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
        // autoplay={{
        //   delay: 7000,
        //   disableOnInteraction: false,
        // }}
        modules={[Pagination, Navigation, Autoplay]}
        className="mySwiper h-[474px]"
      >
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/lifestyleS1.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 z-10 w-[520px] h-[274.6px]">
            <img 
              src="/assets/dataimg/scooter.svg" 
              alt="" 
              className="w-auto mb-2" 
            />
            <p className="text-2xl  text-white mb-10 mt-5">Go further, ride smoother5</p>
            <ButtonN3 />
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/lifestyleS2.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <h2 className="text-4xl font-bold mb-6 text-black"><span className='text-6xl'>XIAOMI</span> <br /> Mesh System AX3000 NE</h2>
            <p className="text-2xl  text-black mb-10 mt-5">Whole-home Wi-Fi 6 coverage</p>
            <ButtonN1 />
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/lifestyleS3.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <h2 className="text-4xl font-bold mb-6 text-white"><span className='text-5xl mb-2 inline-block'>XIAOMI Body</span> <br />  Composition Scale S400</h2>
            <p className="text-2xl mb-10 text-white">Dual-frequency precision for in-depth health checking</p>
            <ButtonN3 />
          </div>
        </SwiperSlide>
        
        <SwiperSlide 
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/dataimg/lifestyleS4.jpg)' }}
        >
          <div className="absolute left-40 top-1/2 transform -translate-y-1/2 text-left z-10 w-[520px] h-[274.6px]">
            <h2 className="text-5xl font-bold mb-6 text-black">Xiaomi Cordless Pressure Washer</h2>
            <p className="text-2xl mb-10 text-black">All-in-one, portable powerful washer</p>
            <ButtonN1 />
          </div>
        </SwiperSlide>

      </Swiper>
    </>
  );
}
