import React from 'react'
import { Link } from 'react-router-dom'
import ButtonN4 from './ButtonN4';
import ButtonN1 from './ButtonN1';

const SmartHomeData =[
    {
        id:1,
        title:"TV & Home",
        categories: [
            {
                id: 1,
                name: "Xiaomi TV Max 100 2025",
                image: "XiaomiTVmax100-2025.webp",
                desc: "Ultra-large 4K display Maximize your view with stunning clarity"
            },
            {
                id: 2,
                name: "Mijia Air Conditioner Pro Eco 2.6 kW",
                image: "MijiaAirConditioner.webp",
                desc: "Mijia AI Energy Saving mode for advanced power saving Gentle airflow with micro-hole air flaps"
            },
            {
                id: 3,
                name: "Xiaomi TV Box S (2nd Gen)",
                image: "XiaomiTVBoxS(2nd Gen).webp",
                desc: "Powerful processor 4K Ultra HD"
            },
            {
                id: 4,
                name: "Xiaomi Smart Projector L1 Pro",
                image: "XiaomiSmartProjectorL1Pro.webp",
                desc: "Advanced fully sealed optical engine design"
            },
            {
                id: 5,
                name: "Xiaomi Soundbar Pro 2.1 ch",
                image: "XiaomiSoundbarPro2.1ch.webp",
                desc: "Total 3 drivers with 300W maximum power Dolby Audio™, DTS Virtual:X"
            }
        ]
    },
    {
        id:2,
        title: "Vacuum Cleaner",
        categories: [
            {
                id: 1,
                name: "Xiaomi Robot Vacuum X20 Max",
                image: "XiaomiRobotVacuumX20Max.webp",
                desc: "All-in-one base station Extendable mop arm"
            },
            {
                id: 2,
                name: "Xiaomi Robot Vacuum H40",
                image: "XiaomiRobotVacuumH40.webp",
                desc: "Anti-tangle vacuuming/mopping with large-capacity dust collection"
            },
            {
                id: 3,
                name: "Xiaomi Truclean W30 Pro Wet Dry Vacuum",
                image: "XiaomiTrucleanW30ProWetDryVacuum.webp",
                desc: "4-stage anti-tangling 5 water stain prevention features"
            }
            ,
            {
                id: 4,
                name: "Xiaomi Vacuum Cleaner G20 Max",
                image: "XiaomiVacuumCleanerg20Max.webp",
                desc: "180AW powerful suction, versatile cleaning for the entire home"
            },
            {
                id: 5,
                name: "Xiaomi Dust Mite Vacuum Cleaner 2 Pro",
                image: "XiaomiDustMiteVacuumCleaner2Pro.webp",
                desc: "Smart dust mite detection LED UV light for safe sterilization"
            }
        ]
    },
    {
        id: 3,
        title: "Environment Appliance",
        categories: [
            {
                id: 1,
                name: "Mijia Smart Air Purifier 6",
                image: "MijiaSsmartairPurifier6.webp",
                desc: "Upgraded five-sensor system for professional home air management"
            },
            {
                id: 2,
                name: "Xiaomi Smart Inverter Dehumidifier",
                image: "XiaomiSmartInverterDehumidifier.webp",
                desc: "Reduces humidity in 11 minutes*"
            },
            {
                id: 3,
                name: "Xiaomi Smart Humidifier 2",
                image: "XiaomiSmartHumidifier2.webp",
                desc: "UV-C ultraviolet rays Eliminates 99.9% of bacteria*"
            },
             {
                id: 4,
                name: "Xiaomi Smart Graphene Heater",
                image: "XiaomiSmartGrapheneHeater.webp",
                desc: "3-second rapid heating For Sun-like warmth"
            },
            {
                id: 5,
                name: "Xiaomi Smart Standing Fan 2 Pro",
                image: "XiaomiSmartStandingFan2Pro.webp",
                desc: "Wireless & portable, natural breeze delivered via double-layer fan blades"
            },
            {
                id: 6,
                name: "Xiaomi Rechargeable Mini Fan",
                image: "XiaomiRechargeableMiniFan.webp",
                desc: "Handheld+desktop fan Bring a refreshing breeze in various scenarios"
            }

        ]
    },
    {
        id: 4,
        title: "Kitchen Appliances",
        categories: [
            {
                id: 1,
                name: "Xiaomi Blender Pro",
                image: "XiaomiBlenderPro.webp",
                desc: "1.75L large capacity, great for sharing 3 powerful blending modes"
            },
            {
                id: 2,
                name: "Xiaomi Smart Electric Hot Water Dispenser 5L",
                image: "XiaomiSmartElectricHotWaterDispenser5L.webp",
                desc: "Safe materials used throughout"
            },
            {
                id: 3,
                name: "Xiaomi Smart Filtered Water Dispenser Pro",
                image: "XiaomiSmartFilteredWaterDispenserPro.webp",
                desc: "6-stage RO filtration BPA-free and silicone-free"
            }

        ]
    },
    {
        id: 5,
        title: "Cooking Appliances",
        categories: [
            {
                id: 1,
                name: "Xiaomi Smart Cooking Robot",
                image: "XiaomiSmartCookingRobot.webp",
                desc: "3D induction heating technology 35 functions in 1 machine"
            },
            {
                id: 2,
                name: "Xiaomi Dual Zone Air Fryer 10L",
                image: "XiaomiDualZoneAirFryer10L.webp",
                desc: "3.5L + 6.5L, 10L large capacity 71%* boost in efficiency"
            },
            {
                id: 3,
                name: "Xiaomi Smart Kettle 2 Pro",
                image: "XiaomiSmartKettle2Pro.webp",
                desc: "Precise temperature controls Multiple water boiling modes"
            },
            {
                id: 4,
                name: "Xiaomi Microwave Oven",
                image: "XiaomiMicrowaveOven.webp",
                desc: "Classic dual-knob control 700W quick heating microwave"
            },
            {
                id: 5,
                name: "Xiaomi Induction Cooker Lite",
                image: "XiaomiInductionCookerLite.webp",
                desc: "2100W power load 9-level heat adjustment"
            },
            {
                id: 6,
                name: "Xiaomi Multifunctional Rice Cooker 4L",
                image: "XiaomiMultifunctionalIRiceCooker4L.webp",
                desc: "860W high-powered heating 10 function menus"
            },
            {
                id: 7,
                name: "Xiaomi Multifunctional Hot Pot Cooker 6L",
                image: "XiaomiMultifunctionalHotPotCooker6L.webp",
                desc: "2000W high power Consistent heating when boiling"
            },
            {
                id: 8,
                name: "Xiaomi Toaster",
                image: "XiaomiToaster.webp",
                desc: "Food contact material interior Foldable toast rack"
            },
            {
                id: 9,  
                name: "Xiaomi Semi-automatic Espresso Machine",
                image: "XiaomiSemi-automaticEspressoMachine.webp",
                desc: "Compact space-saving design 20Bar pump for stable extraction"
            }
        ]
    },
    {
        id: 6,
        title:"Smart Lights",
        categories: [
            {
                id: 1,
                name: "Xiaomi Smart Lightstrip Pro",
                image: "XiaomiSmartLightstripPro.webp",
                desc: "Soft, uniform colour changes for maximum atmosphere"
            },
            {
                id: 2,
                name: "Xiaomi Night Light 3",
                image: "XiaomiNightLight3.webp",
                desc: "Illuminates your path with a gentle light, casting a comforting glow during dark nights"
            },
            {
                id: 3,
                name: "Mi Bedside Lamp 2",
                image: "MiBedsideLamp2.webp",
                desc: "Fill the whole room with soft light"
            },
            {
                id: 4,
                name: "Xiaomi LED Desk Lamp 2",
                image: "xiaomiDeskLamp2.webp",
                desc: "Illuminate your desktop like the morning sun"
            },
            {
                id: 5,
                name: "Xiaomi Magnetic Reading Light Bar",
                image: "XiaomiMagneticReadingLightBar.webp",
                desc: "Versatile wireless light— dazzling illumination always by your side"
            },
            {
                id: 6,
                name: "Mi Smart LED Bulb (Warm White)",
                image: "MiSmartLEDBulb(WarmWhite).webp",
                desc: "Enjoy bright daylight and multiple smart controls"
            }
        ]
    },
    {
        id: 7,
        title:"Home Security",
        categories: [
            {
                id: 1,
                name: "Xiaomi Smart Camera C201",
                image: "XiaomiSmartCameraC201.webp",
                desc: "3MP full colour in low light Active physical lens shielding"
            },
            {
                id: 2,
                name: "Xiaomi Outdoor Camera CW100 Dual",
                image: "XiaomiOutdoorCameraCw100Dual.webp",
                desc: "One device, two lenses Clear and vibrant visuals"
            },
            {
                id: 3,
                name: "Xiaomi Smart Doorbell 3",
                image: "XiaomiSmartDoorbel3.webp",
                desc: "Ultra-clear 2K resolution, watches over your door and home"
            },
            {
                id: 4,
                name: "Xiaomi Automatic Smart Door Lock",
                image: "XiaomiAutomaticSmartDoorLock.webp",
                desc: "High-end and fully automatic, open door with one touch"
            },
            {
                id: 5,
                name: "Xiaomi Smart door lock NFC Card",
                image: "XiaomiSmartDoorLockNFCCrad.webp",
                desc: "Convenient and safe door access card"
            },
            {
                id: 6,
                name: "Xiaomi Smart Plug 2 (Wifi)",
                image: "XiaomiSmartPlug2(Wifi).webp",
                desc: "Make traditional appliances smart"
            }
        ]
    }
]

function SmartHome() {
  return (
    <div className="w-full mx-auto py-8 bg-[#F7F7F7]">
      {SmartHomeData.map((category) => (
        <div key={category.id} className="mb-16">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-8">
            {category.title}
          </h2>

                     <div className="text-center mb-8">
                        <Link to={`/category/smart-home/${category.title.toLowerCase().replace(/[^a-z0-9\s-]/gi, '').trim().replace(/\s+/g, '-')}`}>
                            <ButtonN4 />
                        </Link>
                    </div>

          {/* Products Container */}
          <div className="flex flex-wrap justify-center gap-5">
            {/* Products */}
            {category.categories.map((product, index) => {
              // Determine if this product should be large (736.4px)
              let isLargeCard = false;
              
              if (category.title === "TV & Home" || category.title === "Vacuum Cleaner" || category.title === "Cooking Appliances") {
                // First 2 products are large
                isLargeCard = index < 2;
              } else if (category.title === "Environment Appliance" || category.title === "Smart Lights" || category.title === "Home Security") {
                // Only first product is large
                isLargeCard = index === 0;
              } else if (category.title === "Kitchen Appliances") {
                // All products are small
                isLargeCard = false;
              }

              return (
                <div 
                  key={product.id}
                  className="bg-white hover:shadow-md transition-shadow flex flex-col items-center text-center"
                  style={{
                    width: isLargeCard ? '736.4px' : '360.2px',
                    height: '550.9px',
                    padding: '28.8px'
                  }}
                >
                  <h3 className="text-xl font-semibold mb-4">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-lg mb-6 flex-grow">
                    {product.desc}
                  </p>
                  <ButtonN1 />
                  <img 
                    src={`/assets/dataimg/${product.image}`}
                    alt={product.name}
                    className={
                      isLargeCard 
                        ? "max-w-full max-h-[250px] object-contain" 
                        : "max-w-full h-auto"
                    }
                  />
                </div>
              );
            })}

                        {/* ALL Products Card */}
                        <Link
                            to={`/category/smart-home/${category.title.toLowerCase().replace(/[^a-z0-9\s-]/gi, '').trim().replace(/\s+/g, '-')}`}
                            className="bg-white  hover:shadow-md flex flex-col items-center justify-center text-center cursor-pointer  transition-shadow"
                            style={{
                                width: '360.2px',
                                height: '550.9px',
                                padding: '28.8px'
                            }}
                        >
                            <h3 className="text-xl font-semibold mb-4">
                                ALL Products
                            </h3>
                            <div className="text-yellow-500 text-3xl px-3 pb-2 py-1 border-2 border-yellow-500 rounded-2xl">
                                →
                            </div>
                        </Link>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SmartHome