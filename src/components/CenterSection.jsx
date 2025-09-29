import React, { useState } from 'react'

const productData = [
  {
    id: 0,
    category: "Stay on Trend",
    mainProduct: {
      tagline: "Master light, capture night",
      infoline:"Leica Summilux optical lens Light Fusion 900 image sensor ",
      image: "StayOnTrend.webp",
      image2:"14TT.svg"
    },
    thumbnails: [
      { name: "Redmi Note 14 Pro+ 5G", image: "redmiNote14Pro+5g.webp", desc: "Meet Sand Gold"},
      { name: "Xiaomi Smart Band 10", image: "xiaomiSmartBand10.webp", desc: "Fit in style" },
      { name: "Xiaomi Watch S4", image: "xiaomiWatchS4.webp", desc: "Dial up your style" },
      { name: "Xiaomi Buds 5", image: "xiaomiBuds5.webp", desc: "Hear the difference" }
    ]
  },
  {
    id: 1,
    category: "Lifestyle Companions",
    mainProduct: {
      tagline: "Outstanding power efficiency",
      image: "LifestyleCompanios.webp",
      image2:"Mija.svg"
    },
    thumbnails: [
      { name: "Xiaomi Vacuum Cleaner G20 MAX", image: "XiaomiVacuumCleanerg20Max.webp", desc: "180AW powerful suction, versatile cleaning for the entire home" },
      { name: "Xiaomi Smart Scent Diffuser", image: "XiaomiSmartScentDiffuser.webp", desc: "Smart scent intensity adjustment to suit your preferences" },
      { name: "Xiaomi Cordless Hair Straightener Brush", image: "XiaomiCordlessHairStraigehtenerBrush.webp", desc: "Create sleek styles anywhere with a single brush" },
      { name: "Xiaomi Automatic Soap Dispenser", image: "XiaomiAutomaticSoapDispenser.webp", desc: "Hand protection with 20 seconds of cleansing" }
    ]
  },
  {
    id: 2,
    category: "Immersive Entertainment",
    mainProduct: {
      tagline: "Stunning in every scene",
      infoline:"QD-Mini LED",
      image: "immersiveEntertainment.webp",
      image2:"miniLed75.svg"
    },
    thumbnails: [
      { name: "Xiaomi Soundbar Pro 2.1 ch", image: "XiaomiSoundbarPro2.1ch.webp", desc: "Cinematic sound experience" },
      { name: "Xiaomi TV Stick 4K (2nd Gen)", image: "XiaomiTVStick4K(2nd Gen).webp", desc: "Ultra-clear visuals" },
      { name: "Xiaomi Sound Party", image: "XiaomiSoundParty.webp", desc: "Powerful sound with stylish design" },
      { name: "Xiaomi Smart Projector L1 Pro", image: "XiaomiSmartProjectorL1Pro.webp", desc: "Project and play" }
    ]
  },
  {
    id: 3,
    category: "Enjoy the Outdoors",
    mainProduct: {
      tagline: "Go bigger, ride smoother",
      image: "EnjoTheOutdoors.webp",
      image2:"Scooter5+.svg"
    },
    thumbnails: [
      { name: "Xiaomi Expandable Luggage", image: "XiaomiExpandableLuggage.webp", desc: "The perfect travel companion" },
      { name: "Xiaomi Roll Top Casual Backpack", image: "XiaomiRollTopCasualBackpack.webp", desc: "An adaptable capacity so you can explore freely" },
      { name: "Xiaomi Smart Audio Glasses", image: "XiaomiSmartAudioGlasses.webp", desc: "An auditory experience from your glasses" },
      { name: "Xiaomi 33W Magnetic Power Bank 10000 (Integrated Cable)", image: "Xiaomi33WMagneticPowerBank10000(IntegratedCable).webp", desc: "33W wired fast charging and instant wireless charging" }
    ]
  }
];

function CenterSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentData = productData[activeTab];

  return (
    <div className='py-12 bg-[#F7F7F7]'>
        <div>
        <h2 className="text-[30px] text-[#191919] mb-12 text-center font-bold">Featured Products</h2>
        <div className="flex justify-center">
            <ul className="flex space-x-8">
                {productData.map((product, index) => (
                  <li key={product.id}>
                    <a 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTab(index);
                      }}
                      className={`text-[18px] font-bold text-[#191919] pb-6 border-b-3 transition-colors duration-300 ${
                        activeTab === index 
                          ? 'text-orange-500 border-orange-500' 
                          : 'border-transparent hover:text-orange-500'
                      }`}
                    >
                      {product.category}
                    </a>
                  </li>
                ))}
            </ul>
        </div>
        </div>

      <div className='bg-white w-[1352px] mx-auto rounded-xl '>

        <div className="mt-6 max-w-8xl mx-auto p-4 ">
            <div className="flex gap-8 mb-12 bg-[#f7f7f7] group">
                <div className="flex-1 overflow-hidden">
                  <img 
                    src={`/assets/dataimg/${currentData.mainProduct.image}`} 
                    alt={currentData.mainProduct.name} 
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center items-center text-center">
                    <img 
                      src={`/assets/dataimg/${currentData.mainProduct.image2}`} 
                      alt={currentData.mainProduct.name} 
                      className="w-[350px] h-auto mb-4"
                    />
                    <p className="text-lg font-bold text-black mb-4">{currentData.mainProduct.tagline}</p>
                    {currentData.mainProduct.infoline && (
                      <p className="text-base font-bold text-black mb-4">{currentData.mainProduct.infoline}</p>
                    )}
                    <a href="" className="text-xl font-bold text-[#191919] hover:text-orange-500 transition-colors mb-4">
                      {currentData.mainProduct.name}
                    </a>
                    <div>
                      <a href="" className="text-white font-semibold bg-black rounded-xl px-6 py-2 inline-block">Learn More</a>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {currentData.thumbnails.map((item, index) => (
                  <div key={index} className="bg-[#F7F7F7] rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow text-center">
                      <img 
                        src={`/assets/dataimg/${item.image}`} 
                        alt={item.name} 
                        className="h-48 object-cover rounded-lg mb-4 mx-auto hover:-translate-y-2 transition-transform duration-300"
                      />
                      <h3 className="text-lg font-semibold text-[#191919] mb-2">{item.name}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  )
}

export default CenterSection