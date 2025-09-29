import React, { useState, useEffect } from 'react'

function PocoHeader({ hasActiveDropdown = false }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    let lastScrollY = 0;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const isScrollingDown = scrollY > lastScrollY;
          
          if (isScrollingDown && scrollY > 140) {
            setIsScrolled(true);
          } else if (!isScrollingDown && scrollY < 30) {
            setIsScrolled(false);
          }
          
          lastScrollY = scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`sticky top-0 bg-[#27292D] shadow-md flex flex-col items-center transition-all duration-1000 ease-out ${
      hasActiveDropdown ? 'z-10' : 'z-30'
    } ${isScrolled ? 'h-20' : 'h-[158px]'}`}>
        <div className="flex justify-between items-center px-4 w-full h-full">
          <div className="flex items-center space-x-4">
            <div><img src="/assets/dataimg/pocoNav.png" alt="Logo" className={`transition-all duration-800 ease-out ${isScrolled ? 'h-8' : 'h-12'}`} /></div>
            <div className={`font-medium transition-all text-yellow-400 duration-800 ml-9 ease-out ${isScrolled ? 'text-base' : 'text-lg'}`}>Everything you need, nothing <br /> you don't</div>
          </div>

          <div className={`flex justify-center space-x-2 md:space-x-4 lg:space-x-8 transition-all duration-1000 ease-out ${isScrolled ? 'items-center' : 'items-center'} h-full`}>
              <div className="flex flex-col items-center w-[106px] h-[88px] justify-between relative cursor-pointer hover:scale-75 transition-transform duration-300 group">
                  <div className={`transition-all duration-700 ease-in-out ${isScrolled ? 'transform translate-x-10 -translate-y-10 opacity-0' : 'transform translate-x-0 translate-y-0 opacity-100'}`}>
                    <img src="/assets/dataimg/Fseries.webp" alt="" className="h-16 w-16 object-cover" />
                  </div>
                  <div className={`transition-all duration-800 ease-out ${isScrolled ? 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : 'absolute bottom-0'} `}>
                    <a href="" className="text-xs sm:text-sm text-white font-medium group-hover:text-yellow-400 text-center whitespace-nowrap transition-colors duration-300">POCO F Series</a>
                  </div>
              </div>

              <div className="flex flex-col items-center w-[106px] h-[88px] justify-between relative cursor-pointer hover:scale-75 transition-transform duration-300 group">
                  <div className={`transition-all duration-700 ease-in-out ${isScrolled ? 'transform translate-x-10 -translate-y-10 opacity-0' : 'transform translate-x-0 translate-y-0 opacity-100'}`}>
                    <img src="/assets/dataimg/Xseries.webp" alt="" className="h-16 w-16 object-cover" />
                  </div>
                  <div className={`transition-all duration-800 ease-out ${isScrolled ? 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : 'absolute bottom-0'} `}>
                    <a href="" className="text-xs sm:text-sm text-white font-medium group-hover:text-yellow-400 text-center whitespace-nowrap transition-colors duration-300">POCO X Series</a>
                  </div>
              </div>

              <div className="flex flex-col items-center w-[106px] h-[88px] justify-between relative cursor-pointer hover:scale-75 transition-transform duration-300 group">
                  <div className={`transition-all duration-700 ease-in-out ${isScrolled ? 'transform translate-x-10 -translate-y-10 opacity-0' : 'transform translate-x-0 translate-y-0 opacity-100'}`}>
                    <img src="/assets/dataimg/Mseries.webp" alt="" className="h-16 w-16 object-cover" />
                  </div>
                  <div className={`transition-all duration-800 ease-out ${isScrolled ? 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : 'absolute bottom-0'} `}>
                    <a href="" className="text-xs sm:text-sm text-white font-medium group-hover:text-yellow-400 text-center whitespace-nowrap transition-colors duration-300">POCO M Series</a>
                  </div>
              </div>

              <div className="flex flex-col items-center w-[106px] h-[88px] justify-between relative cursor-pointer hover:scale-75 transition-transform duration-300 group">
                  <div className={`transition-all duration-700 ease-in-out ${isScrolled ? 'transform translate-x-10 -translate-y-10 opacity-0' : 'transform translate-x-0 translate-y-0 opacity-100'}`}>
                    <img src="/assets/dataimg/Cseries.webp" alt="" className="h-16 w-16 object-cover" />
                  </div>
                  <div className={`transition-all duration-800 ease-out ${isScrolled ? 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : 'absolute bottom-0'} `}>
                    <a href="" className="text-xs sm:text-sm text-white font-medium group-hover:text-yellow-400 text-center whitespace-nowrap transition-colors duration-300">POCO C Series</a>
                  </div>
              </div>

              <div className="flex flex-col items-center w-[106px] h-[88px] justify-between relative cursor-pointer hover:scale-75 transition-transform duration-300 group">
                  <div className={`transition-all duration-700 ease-in-out ${isScrolled ? 'transform translate-x-10 -translate-y-10 opacity-0' : 'transform translate-x-0 translate-y-0 opacity-100'}`}>
                    <img src="/assets/dataimg/AIlotseries.webp" alt="" className="h-16 w-16 object-cover" />
                  </div>
                  <div className={`transition-all duration-800 ease-out ${isScrolled ? 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : 'absolute bottom-0'} `}>
                    <a href="" className="text-xs sm:text-sm text-white font-medium group-hover:text-yellow-400 text-center leading-tight whitespace-nowrap transition-colors duration-300">POCO AILot Series</a>
                  </div>
              </div>
          </div>
        </div>
    </div>
  )
}

export default PocoHeader


