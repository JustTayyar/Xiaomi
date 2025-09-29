import React from 'react'
import { Link } from 'react-router-dom'
import ButtonN1 from './ButtonN1'
import ButtonN4 from './ButtonN4'

const WearablesData =[
    {
    id: 1,
    name:"Smart Watch",
    categories: [
        {id:1,
         image:"smartwatchs.jpg",
         image2: "S4.svg",
         desc: "Dial up your style"
        },
        { id: 2,
          name: "Xiaomi Watch 2",
          image: "xiaomiWatch2.webp", 
          desc: "Powered by Snapdragon® W5+ Gen 1" 
        },
        { id: 3,
          name:"Redmi Watch 5",
          image: "redmiWatch5.webp",
          desc: "2.07\" ultra-thin bezel AMOLED display"
        }
    ]
    },
    {
     id: 2,
     name:"Smart Band",
     categories: [
          { 
             id: 1,
             image: "bands.jpg",
             image2: "SmartBand.svg", 
             desc: "Fit in style" },
          { 
             id: 2,
             name:"Xiaomi Smart Band 9 Pro",
             image: "xiaomiSmartBand9Pro.webp",
             desc: "Up to 21-day battery life*Supports 150+ sports modes"
          },
          { id: 3,
             name: "Xiaomi Smart Band 9",
             image: "xiaomiSmartBand9.webp",
             desc: "Colourful metallic frame with multi-scenario accessories"
          }
     ]
    },
    {
        id: 3,
        name:"TWS Earphone",
        categories: [
            { 
              id: 1,
              image: "budsbuds.jpg",
              image2: "buds5.svg",
              desc: "Hear the diffrence" },
            { id: 2,
              name: "Xiaomi Buds 4 Pro",
              image: "xiaomiBuds4Pro.webp",
              desc: "Supports Hi-Res Audio Wireless with Sony's LDAC* Low distortion super balance driver" },
            { id: 3,
              name: "Xiaomi Buds 5 Pro",
              image: "xiaomiBuds5Pro.webp",
              desc: "Certified Hi-Res Audio with LDAC" }
        ]
    },
]

const formatSlug = (s = '') =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

function Wearables() {
  return (
    <div className="w-full mx-auto py-8 bg-[#F7F7F7]">
      {WearablesData.map((category) => (
        <div key={category.id} className="mb-16">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-8">
            {category.name}
          </h2>

          {/* ButtonN1 - title-ın altında */}
          <div className="text-center mb-8">
            <Link to={`/category/wearables/${formatSlug(category.name)}`}>
              <ButtonN4 />
            </Link>
          </div>

          {/* Products Container */}
          <div className="flex flex-wrap justify-center gap-5">
            {/* ilk mehsul*/}
            {category.categories[0] && (
              <div 
                className="w-full h-[600px] relative flex items-center justify-start pl-12 mb-5"
                style={{
                  backgroundImage: `url(/assets/dataimg/${category.categories[0].image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="text-white">
                  {category.categories[0].image2 && (
                    <img 
                      src={`/assets/dataimg/${category.categories[0].image2}`}
                      alt=""
                      className="mb-4 max-w-[450px]"
                    />
                  )}
                  <p className="text-3xl mb-10 font-medium text-black">
                    {category.categories[0].desc}
                  </p>
                  <ButtonN1/>
                </div>
              </div>
            )}

            {/* Other Products */}
            {category.categories.slice(1).map((product) => (
              <div 
                key={product.id}
                className="bg-white  hover:shadow-md  flex flex-col items-center text-center"
                style={{
                  width: '736.4px',
                  height: '550.9px',
                  padding: '28.8px'
                }}
              >
                <h3 className="text-2xl font-bold mb-4">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-xl mb-6 flex-grow">
                  {product.desc}
                </p>
                <ButtonN1/>
                <img 
                  src={`/assets/dataimg/${product.image}`}
                  alt={product.name}
                  className="max-w-full max-h-[250px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Wearables