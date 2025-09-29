import React from 'react'
import { AiFillInstagram, AiFillYoutube } from "react-icons/ai";
import { GrFacebookOption } from "react-icons/gr";
import { FaXTwitter } from "react-icons/fa6";
import { SiXiaomi } from "react-icons/si"

function PocoFooter() {
  return (
    <div className='flex justify-start items-center gap-6 bg-[#27292D] text-white px-6 py-10'>
        <div>Follow POCO</div>
        <div className="space-y-6" bis_skin_checked="1">
            <div className="flex justify-start space-x-6" bis_skin_checked="1">
                <a rel="noopener noreferrer" href="#" title="Facebook" className="flex items-center justify-center w-8 h-8 text-black hover:bg-blue-600 bg-gray-300 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1">
                    <GrFacebookOption className="text-xl" />
                </a>
                <a rel="noopener noreferrer" href="#" title="YouTube" className="flex items-center justify-center w-8 h-8 bg-gray-300 hover:bg-red-600 text-black hover:text-white rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1">
                    <AiFillYoutube className="text-xl" />
                </a>
                <a rel="noopener noreferrer" href="#" title="Instagram" className="flex items-center justify-center w-8 h-8 bg-gray-300 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 text-black hover:text-white rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1">
                    <AiFillInstagram className="text-xl" />
                </a>
                <a rel="noopener noreferrer" href="#" title="X" className="flex items-center justify-center w-8 h-8 bg-gray-300 hover:bg-gray-600 text-black hover:text-white rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1">
                    <FaXTwitter className="text-xl" />
                </a>
                <a rel="noopener noreferrer" href="#" title="Xiaomi" className="flex items-center justify-center w-8 h-8 bg-gray-300 hover:bg-gradient-to-br hover:from-orange-500 hover:to-red-500 text-black hover:text-white rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1">
                    <SiXiaomi className="text-xl" />
                </a>
            </div>
    
        </div>
        <div className='ml-16 flex items-center '>About <strong className='font-medium text-2xl ml-4'>POCO</strong></div>
    </div>
  )
}

export default PocoFooter