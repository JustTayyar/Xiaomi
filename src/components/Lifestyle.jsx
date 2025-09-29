import React from 'react'
import { Link } from 'react-router-dom'
import ButtonN1 from './ButtonN1'
import ButtonN4 from './ButtonN4';
const LifestyleData = [
  {
    id: 1,
    title: "Outdoors",
    categories: [
      {
        id: 1,
        name: "Xiaomi Electric Scooter 5 Plus",
        image: "XiaomiElectricScooter5Plus.webp",
        desc: "60km long travel range reduces charging frequency"
      },
      {
        id: 2,
        name: "Xiaomi Portable Electric Air Compressor 2",
        image: "XiaomiPortableElectricAirCompressor2.webp",
        desc: "The 2nd generation air compressor with faster tire inflation"
      },
      {
        id: 3,
        name: "Xiaomi Multi-function Camping Lantern",
        image: "XiaomiMulti-functionCampingLantern.webp",
        desc: "Separable design and multi-colour effects for various scenarios"
      },
      {
        id: 4,
        name: "Xiaomi Smart Audio Glasses",
        image: "XiaomiSmartAudioGlasses.webp",
        desc: "Open-ear sound technology for your listening freedom"
      },
      {
        id: 5,
        name: "Xiaomi Roll Top Casual Backpack",
        image: "XiaomiRollTopCasualBackpack.webp",
        desc: "An adaptable capacity so you can explore freely"
      }
    ]
  },
  {
    id: 2,
    title: "Office",
    categories: [
      {
        id: 1,
        name: "Xiaomi 2K Monitor A27Qi",
        image: "Xiaomi2kMonitorA27Qi.webp",
        desc: "Slim and simple for effortless work"
      },
      {
        id: 2,
        name: "Xiaomi Wireless Keyboard and Mouse Combo",
        image: "XiaomiWirelessKeyboardandMouseCombo.webp",
        desc: "Enjoy your wireless productivity"
      },
      {
        id: 3,
        name: "Xiaomi Router AX3000T",
        image: "XiaomiRouterAX300T.webp",
        desc: "Full-speed, full-home Wi-Fi 6 coverage"
      },
      {
        id: 4,
        name: "Xiaomi Wi-Fi Range Extender AX1500",
        image: "XiaomiWifiRangeExtenderAx1500.webp",
        desc: "High-speed Wi-Fi 6"
      },
      {
        id: 5,
        name: "Xiaomi LCD Writing Tablet 13.5\" (Color Edition)",
        image: "XiaomiLCDWritingTablet13.5(ColorEdition).webp",
        desc: "Draw on the move, capture moments with a full pallette"
      },
      {
        id: 6,
        name: "Xiaomi 65W Power Dock",
        image: "Xiaomi65WPowerDock.webp",
        desc: "Compact design 65W gallium nitride (GaN)"
      },
      {
        id: 7,
        name: "Xiaomi Dual-interface Flash Drive",
        image: "XiaomiDualinterfaceFlashDrive.webp",
        desc: "Dual-interface compatibility High-speed data access"
      }
    ]
  },
  {
    id: 3,
    title: "Personal",
    categories: [
      {
        id: 1,
        name: "Xiaomi Oscillation Electric Toothbrush Pro",
        image: "XiaomiOscillationElectricToothbrushPro.webp",
        desc: "Smart surface oscillation cleaning Colour digital display"
      },
      {
        id: 2,
        name: "Xiaomi Water Flosser 2",
        image: "XiaomiWaterFlosser2.webp",
        desc: "High-frequency water pulsing for your oral hygiene"
      },
      {
        id: 3,
        name: "Xiaomi High-speed Ionic Hair Dryer",
        image: "XiaomiHughSpeedLonicHairDryer.webp",
        desc: "Powerful airflow for quick drying High negative ion concentration"
      },
      {
        id: 4,
        name: "Xiaomi Electric Shaver S200",
        image: "XiaomiElectricShaverS200.webp",
        desc: "Smart sensor operation Detachable magnetic shaver head"
      },
      {
        id: 5,
        name: "Xiaomi Hair Clipper 2",
        image: "XiaomiHairCliper2.webp",
        desc: "Double-coated high-hardness blade Smart anti-clogging system"
      },
      {
        id: 6,
        name: "Xiaomi Cordless Hair Straightener Brush",
        image: "XiaomiCordlessHairStraigehtenerBrush.webp",
        desc: "Tens of millions of negative ions* Three temperature settings"
      }
    ]
  },
  {
    id: 4,
    title:"Health & Fitness",
    categories: [
      {
        id: 1,
        name: "Xiaomi Smart Scale S200",
        image: "XiaomiSmartScaleS200.webp",
        desc: "4 different readings in one go"
      },
      {
        id: 2,
        name: "Xiaomi Massage Gun",
        image: "XiaomiMassageGun.webp",
        desc: "Intelligent power control Ultra quiet operation"
      },
      {
        id: 3,
        name: "Xiaomi Sport Water Bottle",
        image: "XiaomiSportWaterBottle.webp",
        desc: "1L large capacity Baby-safe Tritan bottle"
      },
      {
        id: 4,
        name: "Xiaomi Smart Pet Food Feeder 2",
        image: "XiaomiSmartPetFoodFeeder2.webp",
        desc: "5L large capacity Accurate weighing"
      },
      {
        id: 5,
        name: "Xiaomi Handheld Garment Steamer",
        image: "XiaomiHandheldGarmentSteamer.webp",
        desc: "Foldable mini steamer for quick wrinkle removal"
      },
      {
        id: 6,
        name: "Xiaomi Automatic Soap Dispenser",
        image: "XiaomiAutomaticSoapDispenser.webp",
        desc: "Rapid foaming in 0.25s* Cute and stylish"
      },
      
    ]
  },
  {
    id: 5,
    title: "Chargings",
    categories: [
      {
        id: 1,
        name: "Xiaomi 165W Power Bank 10000 (Integrated Cable)",
        image: "Xiaomi165WPowerBank10000(IntegratedCable).webp",
        desc: "Dual ports with a combined output of up to 165W Up to 90W self-charging for efficient recharging"
      },
      {
        id: 2,
        name: "Xiaomi 33W Power Bank 10000 (Integrated Cable)",
        image: "Xiaomi33WPowerBank10000(IntegratedCable).webp",
        desc: "Up to 33W fast charging output Built-in USB-C cable for added convenience"
      },
      {
        id: 3,
        name: "Xiaomi 90W HyperCharge Combo (Type-A)",
        image: "Xiaomi90WHyperChargeCombo(Type-A).webp",
        desc: "90W fast charge Smart high-power output"
      },
      {
        id: 4,
        name: "Xiaomi 50W Wireless Charging Stand Pro",
        image: "Xiaomi50WWirelessChargingStandPro.webp",
        desc: "High-efficiency fast charging Ergonomic design for an ideal viewing angle"
      },
      {
        id: 5,
        name: "Xiaomi 6A High-Speed USB4 Braided USB-C to USB-C Cable (1m)",
        image: "Xiaomi6AHigh-SpeedUSB4BraidedUSB-CtoUSB-CCable(1m).webp",
        desc: "40Gbps transmission speed 8K 60Hz video transmission"
      }
    ]
  },
  {
    id: 6,
    title: "Tools",
    categories: [
      {
        id: 1,
        name: "Xiaomi Cordless Pressure Washer",
        image: "XiaomiCordlessPressureWasher.webp",
        desc: "All-in-one, portable powerful washer"
      },
      {
        id: 2,
        name: "Xiaomi Smart Laser Measure",
        image: "XiaomiSmartLaserMeasure.webp",
        desc: "Easy measurement anytime and anywhere"
      },
      {
        id: 3,
        name: "Xiaomi Electric Precision Screwdriver",
        image: "XiaomiElectricPrecisionScrewdriver.webp",
        desc: "Two-speed torque precise control, discover unlimited possibilities"
      },
      {
        id: 4,
        name: "Xiaomi Multi Function Flashlight",
        image: "XiaomiMultiFunctionFlashlight.webp",
        desc: "Multifunctional lighting for car emergencies"
      },
      {
        id: 5,
        name: "Xiaomi 12V Max Brushless Cordless Drill",
        image: "Xiaomi12VMaxBrushlessCordlessDrill.webp",
        desc: "Powerful brushless motor with lithium battery"
      }
    ]
  }
  
]
function Lifestyle() {
  return (
    <div>
    <div className="w-full mx-auto py-8 bg-[#F7F7F7]">
      {LifestyleData.map((category) => (
        <div key={category.id} className="mb-16">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-8">
            {category.title}
          </h2>
          <div className="flex justify-center mb-8">
            <Link to={`/category/lifestyle/${category.title.toLowerCase().replace(/[^a-z0-9\s-]/gi, '').trim().replace(/\s+/g, '-')}`}>
              <ButtonN4/>
            </Link>
          </div>

          {/* Products Container */}
          {/* Hero section: first two products shown large and side-by-side on md+ */}
          {(category.categories || []).length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 px-4 w-full justify-items-center">
              {(category.categories || []).slice(0, 2).map((product, idx) => (
                <div
                  key={`hero-${product.id}-${idx}`}
                  className="bg-white hover:shadow-md flex flex-col items-center text-center rounded-lg overflow-hidden w-full max-w-[736px] h-[540px] p-6"
                >
                  <h3 className="text-3xl font-bold mb-4">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-3 text-lg flex-grow">
                    {product.desc}
                  </p>
                  <ButtonN1 />
                  <div className="w-full flex items-center justify-center mt-4">
                    <img
                      src={`/assets/dataimg/${product.image}`}
                      alt={product.name}
                      className="max-w-full max-h-[320px] object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Regular products grid for remaining items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center px-4">
            {(category.categories || []).slice(2).map((product) => (
              <div key={product.id} className="bg-white hover:shadow-md flex flex-col items-center text-center rounded-lg overflow-hidden w-full max-w-[360px] h-[520px] p-6">
                <h3 className="text-2xl font-bold mb-4">{product.name}</h3>
                <p className="text-gray-600 mb-2 text-lg flex-grow">{product.desc}</p>
                <ButtonN1 />
                <div className="w-full flex items-center justify-center mt-4">
                  <img src={`/assets/dataimg/${product.image}`} alt={product.name} className="max-w-full h-auto object-contain" />
                </div>
              </div>
            ))}

            {/* ALL Products Card */}
            <Link
              to={`/category/lifestyle/${category.title.toLowerCase().replace(/[^a-z0-9\s-]/gi, '').trim().replace(/\s+/g, '-')}`}
              className="bg-white flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-md transition-shadow w-full max-w-[360px] h-[520px] p-6 rounded-lg"
            >
              <h3 className="text-2xl font-bold mb-4">ALL Products</h3>
              <div className="text-yellow-500 text-3xl px-3 pb-2 py-1 border-2 border-yellow-500 rounded-2xl">→</div>
            </Link>
          </div>
        </div>
      ))}
    </div>
    </div>
  )
}

export default Lifestyle