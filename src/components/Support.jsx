import React from 'react'
import { PiShoppingBagBold } from "react-icons/pi"
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2"
import { VscTools } from "react-icons/vsc"
import { LuLayers } from "react-icons/lu"
import { FiSearch } from "react-icons/fi"
import { FaAngleRight, FaXTwitter } from "react-icons/fa6"
import RecommendBtn from './RecommendBtn'
import { AiFillYoutube } from 'react-icons/ai'
import { GrFacebookOption } from 'react-icons/gr'

function Support() {
  return (
    <div className="container mx-auto p-6 bg-[#F7F7F7]">
        <h1 className="text-3xl font-bold text-center mb-8">Xiaomi Support</h1>
        
        {/* Search Input */}
        <div className="relative max-w-md mx-auto mb-12">
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="search" 
            placeholder="Search for help..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          />
        </div>

        {/* Support Categories */}
        <div className=" flex gap-35 justify-center">
            <div className="flex flex-col items-center p-6 cursor-pointer min-w-[200px] group hover:text-orange-500 transition-colors duration-300">
                <PiShoppingBagBold className="w-8 h-8 group-hover:text-orange-500 transition-colors duration-300" />
                <span className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition-colors duration-300">About Service</span>
            </div>
            
            <div className="flex flex-col items-center p-6 cursor-pointer min-w-[200px] group hover:text-orange-500 transition-colors duration-300">
                <HiOutlineDevicePhoneMobile className="w-8 h-8 group-hover:text-orange-500 transition-colors duration-300" />
                <span className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition-colors duration-300">Find My Device</span>
            </div>

            <div className="flex flex-col items-center p-6 cursor-pointer min-w-[200px] group hover:text-orange-500 transition-colors duration-300">
                <VscTools className="w-8 h-8 group-hover:text-orange-500 transition-colors duration-300" />
                <span className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition-colors duration-300">Warranty Policy</span>
            </div>

            <div className="flex flex-col items-center p-6 cursor-pointer min-w-[200px] group hover:text-orange-500 transition-colors duration-300">
                <LuLayers className="w-8 h-8 group-hover:text-orange-500 transition-colors duration-300" />
                <span className="text-lg font-semibold text-gray-800 group-hover:text-orange-500 transition-colors duration-300">User Guide</span>
            </div>
        </div>
        {/* ---------------------- */}
        {/* ---------------------- */}
        {/* ---------------------- */}

        <div className="flex flex-col items-center gap-15 mt-12 ">

            <div className="w-[1260px] h-[225.100px] flex justify-center items-center gap-40 bg-white">
                <div className="w-[540px] h-[153.100px] py-[36px] px-[80px] flex flex-col justify-center">
                    <div><RecommendBtn /></div> 
                    <h2 className="text-xl font-bold mt-3 mb-2">Xiaomi Support Facebook</h2>
                    <p className="text-gray-600">We at Xiaomi Support Global Official listen to your voice.</p>
                </div>
                <div className="w-[540px] h-[176.712px]">
                    <img src="/assets/dataimg/Support1.png" alt="" className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="w-[1260px] h-[225.100px] flex justify-center items-center gap-40 bg-white">
                <div className="w-[540px] h-[153.100px] py-[36px] px-[80px] flex flex-col justify-center">
                    <div><RecommendBtn /></div>
                    <h2 className="text-xl font-bold mt-3 mb-2">International Warranty Service</h2>
                    <p className="text-gray-600">Enjoy the warranty service at all available countries/regions</p>
                </div>
                <div className="w-[540px] h-[176.712px]">
                    <img src="/assets/dataimg/Support2.png" alt="" className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="w-[1260px] h-[225.100px] flex justify-center items-center gap-40 bg-white">
                <div className="w-[540px] h-[153.100px] py-[36px] px-[80px] flex flex-col justify-center">
                    <div><RecommendBtn /></div>
                    <h2 className="text-xl font-bold mt-3 mb-2">Accessibility</h2>
                    <p className="text-gray-600">Bridging the text divide to achieve information equality</p>
                </div>
                <div className="w-[540px] h-[176.712px]">
                    <img src="/assets/dataimg/Support3.png" alt="" className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="w-[1260px] h-[225.100px] flex justify-center items-center gap-40 bg-white">
                <div className="w-[540px] h-[153.100px] py-[36px] px-[80px] flex flex-col justify-center">
                    <div><RecommendBtn /></div>
                    <h2 className="text-xl font-bold mt-3 mb-2">Xiaomi Self-Repair Service</h2>
                    <p className="text-gray-600">Repair your Xiaomi device yourself</p>
                </div>
                <div className="w-[540px] h-[176.712px]">
                    <img src="/assets/dataimg/Support4.jpg" alt="" className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="w-[1260px] h-[225.100px] flex justify-center items-center gap-40 bg-white">
                <div className="w-[540px] h-[153.100px] py-[36px] px-[80px] flex flex-col justify-center">
                    <div><RecommendBtn /></div>
                    <h2 className="text-xl font-bold mt-3 mb-2">Environmental Social Governance</h2>
                    <p className="text-gray-600">Xiaomi is committed to drive a more sustainable economy</p>
                </div>
                <div className="w-[540px] h-[176.712px]">
                    <img src="/assets/dataimg/Support5.png" alt="" className="w-full h-full object-cover" />
                </div>
            </div>

        </div>
        {/* ---------------------- */}
        {/* ---------------------- */}
        {/* ---------------------- */}

        <div className='w-[1260px] flex justify-center mt-3 mb-18 mx-auto gap-10'>
            <div className='w-[303px] h-[265px] px-[26px] pt-[36px] pb-[36px] bg-white flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <div className='text-center'>
                    <a href="" className='text-[#191919] text-[21px] font-bold flex items-center justify-between'>
                        <span>Scooter Safety Notice</span>
                        <FaAngleRight className="text-sm" />
                    </a>
                    <br />
                    <span className='text-[#191919] text-[18px]'>Mi M365 Electric Scooter – Safety Notice</span>
                </div>
                <div className="flex justify-center items-center"><img src="/assets/dataimg/Su1.png" alt="" className="w-[90px] h-[90px]" /></div>
            </div>

            <div className='w-[303px] h-[265px] px-[26px] pt-[36px] pb-[36px] bg-white flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <div className='text-center'>
                    <a href="" className='text-[#191919] text-[21px] font-bold flex items-center justify-center gap-2'>
                        <span>RF Exposure</span>
                        <FaAngleRight className="text-sm" />
                    </a>
                    <br />
                    <span className='text-[#191919] text-[18px]'>For both Xiaomi and redmi phone</span>
                </div>
                <div className="flex justify-center items-center"><img src="/assets/dataimg/Su2.png" alt="" className="w-[90px] h-[90px]" /></div>
            </div>

            <div className='w-[303px] h-[265px] px-[26px] pt-[36px] pb-[36px] bg-white flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <div className='text-center'>
                    <a href="" className='text-[#191919] text-[21px] font-bold flex items-center justify-center gap-2'>
                        <span>Find DOC</span>
                        <FaAngleRight className="text-sm" />
                    </a>
                    <br />
                    <span className='text-[#191919] text-[18px]'>Declaration of conformity</span>
                </div>
                <div className="flex justify-center items-center"><img src="/assets/dataimg/Su3.png" alt="" className="w-[90px] h-[90px]" /></div>
            </div>

            <div className='w-[303px] h-[265px] px-[26px] pt-[36px] pb-[36px] bg-white flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <div className='text-center'>
                    <a href="" className='text-[#191919] text-[21px] font-bold flex items-center justify-center gap-2'>
                        <span>Check AERS</span>
                        <FaAngleRight className="text-sm" />
                    </a>
                    <br />
                    <span className='text-[#191919] text-[18px]'>Android Enterprise Recommended Smartphones</span>
                </div>
                <div className="flex justify-center items-center"><img src="/assets/dataimg/Su4.png" alt="" className="w-[90px] h-[90px]" /></div>
            </div>
        </div>
        {/* ---------------------- */}
        {/* ---------------------- */}
        {/* ---------------------- */}

        <div className='w-[1260px] h-[369.900px] px-[80px] pt-[40px] pb-[40px]  mx-auto flex justify-between bg-white'>
           <div>
                <h3 className="text-[27px] text-[#191919] font-bold">High frequency FAQ</h3>
                <ul>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">What to do if the Redmi 14C won't turn on or charge?</a></li>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">What to do if there is no response to touch the screen of the Redmi A5?</a></li>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">What to do if the POCO X7 camera automatically shuts off while recording video?</a></li>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">Redmi Note 14 Pro FAQ</a></li>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">How to activate the eSIM card?</a></li>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">How to view hidden APPs on the Xiaomi smartphones?</a></li>
                    <li><a href="" className="text-[18px] text-[#757575] mt-[10px] block hover:text-black transition-colors duration-200">Redmi 15 FAQ</a></li>
                </ul>
           </div>
           <div className="flex h-[52.2px] items-center gap-2">
            <span className="text-[18px] text-[#ff6900]">Learn More</span>
            <FaAngleRight className="text-[#ff6900] text-sm" />
           </div>
        </div>
        {/* ---------------------- */}
        {/* ---------------------- */}
        {/* ---------------------- */}

        <div className='w-[1260px] mt-6  mx-auto flex flex-col justify-between'>

          <div className='w-[1260px] h-[199px]  mx-auto flex justify-between pl-[80px] pr-[177px] items-center bg-white hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
            <div className='font-bold text-[27px] text-[#191919] flex items-center gap-2'>
              Contact us
              <FaAngleRight className="text-[25px] mt-2" />
            </div>
            <div><img src="/assets/dataimg/3point.png" alt="" className='w-[110px]' /></div>
          </div>

          <div className='flex justify-between mt-6 gap-4'>
            <div className='w-[622px] h-[199px] flex justify-between items-center bg-white pl-[80px] pr-[53px] mx-auto hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <p className='font-bold text-[27px] text-[#191919] flex items-center gap-2'>
                  Terms and policy
                  <FaAngleRight className="text-[25px] mt-2" />
                </p>
                <div><img src="/assets/dataimg/SuHeart.png" alt="" /></div>
            </div>
            <div className='w-[622px] h-[199px] flex justify-between items-center bg-white mx-auto pl-[80px] pr-[53px] hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                <p className='font-bold text-[27px] text-[#191919] flex items-center gap-2'>
                  About Xiaomi
                  <FaAngleRight className="text-[25px] mt-1" />
                </p>
                <div><img src="/assets/dataimg/SuInfo.png" alt="" /></div>
            </div>
          </div>

        </div>

        {/* ---------------------- */}
        {/* ---------------------- */}
        {/* ---------------------- */}

        <div className='w-[1260px] mx-auto'>
            <div className=' pt-[48px] pb-[24px] font-bold text-[32px] text-[#191919]'>Follow us at social media</div>
            <div>
                <div className='flex justify-between gap-4 px-40'>
                    <div className='flex flex-col items-center hover:text-orange-500 transition-colors duration-300 group'>
                    <div className='w-[40px] h-[40px] bg-black rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300'>
                        <FaXTwitter className="text-xl text-white" />
                    </div>
                    <p>X</p>
                    </div>

                   <div className='flex flex-col items-center hover:text-orange-500 transition-colors duration-300 group'>
                     <div className='w-[40px] h-[40px] bg-black rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300'>
                      <AiFillYoutube className="text-2xl text-white" />
                    </div>
                    <p>YouTube</p>
                   </div>

                    <div className='flex flex-col items-center hover:text-orange-500 transition-colors duration-300 group'>
                    <div className='w-[40px] h-[40px] bg-black rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300'>
                        <GrFacebookOption className="text-xl text-white" />
                    </div>
                    <p>Facebook</p>
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}

export default Support