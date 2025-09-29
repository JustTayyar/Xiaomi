import React from 'react'
import { BiSupport } from "react-icons/bi";
import { GrShieldSecurity } from "react-icons/gr";
import { LuLayers } from "react-icons/lu";
import { RiQuestionAnswerLine } from "react-icons/ri";


function XSupport() {
  return (
    <div className="py-8 bg[#F7F7F7]">
      {/* Title */}
      <h1 className="text-xl md:text-5xl font-bold text-center text-[#191919] mb-12">
        Xiaomi Support
      </h1>
      
      {/* Support Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 mx-auto">
        <div className="max-w-60 mx-auto text-center group hover:bg-white hover:shadow-lg rounded-xl p-4 transition-all duration-300 cursor-pointer">
            <BiSupport className="w-20 h-20 text-gray-400 group-hover:text-orange-500 mx-auto mb-[8px] transition-colors duration-300" />
            <h3 className="text-[22px] text-[#191919] font-bold py-[16px]">Customer Support</h3>
            <p className="text-base text-gray-500">Contact us via live-chat, email, and phone call</p>
        </div>
        <div className="max-w-60 mx-auto text-center group hover:bg-white hover:shadow-lg rounded-xl p-4 transition-all duration-300 cursor-pointer">
            <GrShieldSecurity className="w-20 h-20 text-gray-400 group-hover:text-orange-500 mx-auto mb-[8px] transition-colors duration-300" />
            <h3 className="text-[22px] text-[#191919] font-bold py-[16px]">Warranty</h3>
            <p className="text-base text-gray-500">Local warranty policy protection is provided</p>
        </div>
        <div className="max-w-60 mx-auto text-center group hover:bg-white hover:shadow-lg rounded-xl p-4 transition-all duration-300 cursor-pointer">
            <LuLayers className="w-20 h-20 text-gray-400 group-hover:text-orange-500 mx-auto mb-[8px] transition-colors duration-300" />
            <h3 className="text-[22px] text-[#191919] font-bold py-[16px]">User Guides</h3>
            <p className="text-base text-gray-500">Find and download your Xiaomi product user guide</p>
        </div>
        <div className="max-w-60 mx-auto text-center group hover:bg-white hover:shadow-lg rounded-xl p-4 transition-all duration-300 cursor-pointer">
            <RiQuestionAnswerLine className="w-20 h-20 text-gray-400 group-hover:text-orange-500 mx-auto mb-[8px] transition-colors duration-300" />
            <h3 className="text-[22px] text-[#191919] font-bold py-[16px]">FAQ</h3>
            <p className="text-base text-gray-500">Search for help about Xiaomi</p>
        </div>
      </div>
    </div>
  )
}

export default XSupport