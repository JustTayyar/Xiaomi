import React from 'react'
import { Link } from 'react-router-dom'
import ButtonN1 from './ButtonN1'
import ButtonN4 from './ButtonN4'
const MobileData = [
    {
    id: 1,
    title:"Xiaomi Series",
    infoline:"A new era of exquisite design",
    categories: [
        {id:1,
         image: "swiper4.jpg",
         image2:"15ULTRAxiaomi.svg",
         desc: "Pinnacle Photography"
        },
        { id: 2,
          name: "Xiaomi 15",
          image: "xiaomi15.webp", 
          desc: "Leica Summilux optical lens Redefining Leica optics" 
        },
        { id: 3,
          name:"Xiaomi MIX Flip",
          image: "xiaomiMixFlip.webp",
          desc: "4.01\" All Around Liquid outer display"
        },
        { id: 4,
          name: "Xiaomi 14T Pro",
          image: "xiaomi14Tpro.webp",
          desc: "Leica Summilux optical lens Triple lens, five focal lengths"
        }
    ]
    },
    {
     id: 2,
     title:"Redmi Series",
     infoline:"The Performance Racer",
     categories: [
          { 
             id: 1,
             image: "redmiredmi.jpg", 
             image2:"note14+.svg",
             desc: "Iconic shots, AI crafted" },
          { 
             id: 2,
             name:"Redmi Note 14 5G",
             image: "redmiNote14Pro5g.webp",
             desc: "108MP AI camera All-Star Durability"
          },
          { id: 3,
             name: "Redmi Note 15 5G",
             image: "redmi15-5g.webp",
             desc: "Massive 7000mAh (typ) battery Snapdragon® 6s Gen 3 with 5G"
          },
          { id: 4,
             name: "Redmi 14C",
             image: "redmi14C.webp", 
             desc: "Immersive 6.88\" display Refined and stylish design" 
           },  
          { id: 5,
             name:"Redmi A3x",
             image: "redmiA3x.webp",
             desc: "Stylish glass back design Smooth 6.71'' 90Hz display*"
          },
          { id: 6,
             name: "Redmi A5",
             image: "redmiA5.webp",
             desc: "32MP AI dual camera\nImmersive 6.88\" display"
          },
          { id: 7,
             name: "Redmi Note 14 5G",
             image: "redmiNote14_5g.webp",
             desc: "200MP AI camera All-Star Durability"
          },
          { id: 8,
             name: "Redmi Note 14",
             image: "redmiNote14.webp",
             desc: "108MP AI camera All-Star Durability"
          }
     ]
    },
    {
        id: 3,
        title:"Poco Series",
        categories: [
            { 
              id: 1,
              image: "pocopoco.webp",
              image2:"f7.svg",
              desc: "Ultrapower Unleashed" },
            { id: 2,
              name: "Poco F7 Pro",
              image: "pocoF7pro.webp",
              desc: "Flagship Snapdragon® 8 Gen 3 Massive 6000mAh (typ) battery" },
            { id: 3,
              name: "Poco F7",
              image: "pocoF7.webp",
              desc: "Flagship Snapdragon® 8s Gen 4 Massive 6500mAh (typ) battery" },
            { id: 4,
              name: "Poco X7 Pro",
              image: "pocoX7pro.webp",
              desc: "Flagship Dimensity 8400-Ultra 6000mAh (typ) battery with 90W HyperCharge" },
            { id: 5,
              name: "Poco X7",
              image: "pocoX7.webp",
              desc: "Powerful Dimensity 7300-Ultra CrystalRes 1.5K 120Hz AMOLED curved display" },
            { id: 6,
              name: "Poco M7 Pro 5G",
              image: "pocoM7Pro_5g.webp",
              desc: "Powerful Dimensity 7025-Ultra 120Hz FHD+ eye-care AMOLED display" },
            { id: 7,
              name: "Poco M7",
              image: "1pocoM7.webp",
              desc: "Massive 7000mAh (typ) battery Powerful Snapdragon® 685" },
            { id: 8,
              name: "Poco C85",
              image: "pocoC85.webp",
              desc: "Massive 6000mAh (typ) battery Immersive 6.9\" display" }
        ]
    },
    {
    id: 4,
    title:"Tablet",
    categories: [
        {
          id: 1,
          image: "swiper3.jpg",
          image2:"pad7.svg",
          desc:"Focus your flow"
        },
        {
            id: 2,
            name: "Redmi Pad 2",
            image: "redmiPad2.webp",
            desc: "11\" 2.5K crystal-clear display Massive 9000mAh(typ) battery"
        },
        {
            id: 3,
            name: "REDMI Pad 2 Play Bundle",
            image: "redmiPad2Play.webp",
            desc: "Matte glass 11\" 2.5K crystal-clear display Massive 9000mAh (typ) battery"
        },
        {
            id: 4,
            name: "Xiaomi Focus Pen",
            image: "FocusPen.webp",
            desc: "Simply pick up the pen to write or add more layers to your artwork"
        }
    ]
    },
    {
     id: 5,
     Title:"Laptop",
     categories: [
        {
            id: 1,
            image: "bookbook.webp",
            image2:"Sbook.svg",
            desc: "Sleek design, powerful performance"
        }
      
     ]
    }
]
function Mobile() {
  return (
    <div className="w-full mx-auto py-8 bg-[#F7F7F7]">
      {MobileData.map((category) => (
        <div key={category.id} className="mb-16">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center mb-4">
            {category.title}
          </h2>
          
          {/* Infoline (if exists) */}
          {category.infoline && (
            <p className="text-center text-lg text-gray-600 mb-8">
              {category.infoline}
            </p>
          )}

          {/* ButtonN1 - infoline varsa onun altında, yoxsa title-ın altında */}
          <div className="text-center mb-8">
            {
              // compute slug for this category title
              (() => {
                const title = category.title || '';
                const lower = title.toLowerCase();
                let typeSlug = lower.replace(/\s+/g, '-');
                // map singular/plural differences
                if (lower.includes('tablet')) typeSlug = 'tablets';
                if (lower.includes('laptop')) typeSlug = 'laptops';
                return (
                  <Link to={`/category/mobile/${typeSlug}`} className="inline-block">
                    <ButtonN4 />
                  </Link>
                );
              })()
            }
          </div>

          {/* Products Container */}
          <div className="flex flex-wrap gap-5">
            {/* First Product - Hero */}
            {category.categories[0] && (
              <div 
                className={`w-full h-[600px] relative flex items-center ${
                  category.id === 2 ? 'justify-end pr-12' : 'justify-start pl-20'
                }`}
                style={{
                  backgroundImage: `url(/assets/dataimg/${category.categories[0].image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="text-white w-[520px]">
                  {category.categories[0].image2 && (
                    <img 
                      src={`/assets/dataimg/${category.categories[0].image2}`}
                      alt=""
                      className="mb-4  w-[350px]"
                    />
                  )}
                  <p className={`text-xl font-medium mb-10 ${
                    category.id === 2 ? 'text-black' : 'text-white'
                  }`}>
                    {category.categories[0].desc}
                  </p>
                  {/* ButtonN1 with conditional styling for Poco series */}
                  {category.id === 3 ? (
                    <a href="" className="text-black font-medium bg-white rounded-xl px-6 py-2 inline-block">
                      Learn More
                    </a>
                  ) : (
                    <ButtonN1/>
                  )}
                </div>
              </div>
            )}

            {/* Other Products */}
            {category.categories.slice(1).map((product) => (
              <div 
                key={product.id}
                className="bg-white  hover:shadow-md flex flex-col items-center text-center"
                style={{
                  width: category.id === 4 && product.id === 2 ? '736.4px' : '360.2px',
                  height: '550.9px',
                  padding: '28.8px'
                }}
              >
                <h3 className="text-2xl font-bold mb-4">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-xl flex-grow">
                  {product.desc}
                </p>
               <ButtonN1/>

                <img 
                  src={`/assets/dataimg/${product.image}`}
                  alt={product.name}
                  className={
                    category.id === 4 && product.id === 2 
                      ? "max-w-full max-h-[300px] object-contain" 
                      : "max-w-full h-auto"
                  }
                />
              </div>
            ))}

            {/* ALL Products Card - Only for Xiaomi, Redmi, Poco */}
            {[1, 2, 3].includes(category.id) && (
              (() => {
                const title = category.title || '';
                const lower = title.toLowerCase();
                let typeSlug = lower.replace(/\s+/g, '-');
                if (lower.includes('tablet')) typeSlug = 'tablets';
                if (lower.includes('laptop')) typeSlug = 'laptops';
                return (
                  <Link
                    to={`/category/mobile/${typeSlug}`}
                    className="bg-white flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-md transition-shadow"
                    style={{
                      width: '360.2px',
                      height: '550.9px',
                      padding: '28.8px'
                    }}
                  >
                    <h3 className="text-xl font-semibold mb-4">ALL Products</h3>
                    <div className="text-yellow-500 text-3xl px-3 pb-2 py-1 border-2 border-yellow-500 rounded-2xl">→</div>
                  </Link>
                );
              })()
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Mobile