import React, { useEffect } from 'react'
import { useData } from '../context/Datacontext'
import PocoFooter from './PocoFooter'
import ButtonN2 from './ButtonN2'
import { useLocation } from 'react-router-dom'

function Poco() {
  const { products } = useData()
  const location = useLocation();
  
  const pocoCategory = products.find(cat => cat.id === 5 && cat.title === 'POCO')
  
  // POCO kategorilerini alalım
  const pocoCategories = pocoCategory?.categories || []

  const formatId = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '').trim();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  return (
    <div className="space-y-12 p-16 mx-auto bg-[#34353B]">
  {/** Scroll to hash if present */}

      {pocoCategories.map((category) => (
        <div key={category.id} id={formatId(category.name)}>
          <h1 className="text-3xl text-center font-bold text-white mb-16">{category.name}</h1>

          {/* 1 mehsul varsa xususi dizayn */}
          {category.subcategories2 && category.subcategories2.length === 1 ? (
            <div className='flex gap-5 bg-[#3A3B42] relative'>
              {/* Sol taraf - yazı */}
              <div 
                className="bg-[#3A3B42] overflow-hidden "
                style={{
                  width: '690px',
                  height: '440px',
                  padding: '28px 24px'
                }}
              >
                <h3 className="text-3xl font-bold text-white mb-6">{category.subcategories2[0].name}</h3>
                <p className="text-xl text-white">{category.subcategories2[0].desc}</p>
                <div className='absolute bottom-6 left-[40%]'>
                <ButtonN2/>
              </div>
              </div>
              
              {/* Sağ taraf - şekil */}
              <div 
                className="overflow-hidden shadow-lg"
                style={{
                  width: '690px',
                  height: '440px',
                }}
              >
                <img 
                  src={`/assets/dataimg/${category.subcategories2[0].img}`} 
                  alt={category.subcategories2[0].name}
                  className="w-full h-full object-cover "
                />
              </div>
              
              {/* ButtonN2 - ana div-in sağ altında */}
              
            </div>
          ) : (
            /* 2 və ya 3 ürün varsa normal düzen */
            <div className='flex gap-5'>
            {/* İlk ürün - həmişə 642px background image ilə */}
            {category.subcategories2 && category.subcategories2[0] && (
              <div 
                className="overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
                style={{
                  width: '690px',
                  height: '440px',
                  padding: '28px 24px',
                  backgroundImage: `url(/assets/dataimg/${category.subcategories2[0].img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                <h3 className="text-2xl font-bold text-white mb-4">{category.subcategories2[0].name}</h3>
                <p className="text-lg text-white">{category.subcategories2[0].desc}</p>
              </div>
            )}
            
            {/* İkinci ürün */}
            {category.subcategories2 && category.subcategories2[1] && (
              <>
                {category.subcategories2.length === 2 ? (
                  /* 2 ürün varsa ikinci ürün də 642px amma img tag ilə */
                  <div 
                    className="bg-[#3A3B42]  shadow-lg transition-transform duration-300 hover:scale-105 overflow-hidden"
                    style={{
                      width: '690px',
                      height: '440px',
                      padding: '28px 24px'
                    }}
                  >
                    <h3 className="text-2xl font-bold text-white mb-4">{category.subcategories2[1].name}</h3>
                    <p className="text-lg text-white mb-4">{category.subcategories2[1].desc}</p>
                    <img 
                      src={`/assets/dataimg/${category.subcategories2[1].img}`} 
                      alt={category.subcategories2[1].name}
                      className="w-65  object-cover mx-auto block transition-transform duration-300 hover:scale-105 overflow-hidden"
                    />
                  </div>
                ) : (
                  /* 3 ürün varsa ikinci ürün 287px */
                  <div 
                    className="bg-[#3A3B42] cursor-pointer transition-transform duration-300 hover:scale-105 overflow-hidden"
                    style={{
                      width: '335px',
                      height: '440px',
                      padding: '28px 24px'
                    }}
                  >
                    <h3 className="text-xl font-bold text-white mb-4">{category.subcategories2[1].name}</h3>
                    <p className="text-sm text-white mb-4">{category.subcategories2[1].desc}</p>
                    <img 
                      src={`/assets/dataimg/${category.subcategories2[1].img}`} 
                      alt={category.subcategories2[1].name}
                      className="w-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                )}
              </>
            )}
            
            {/* Üçüncü ürün - yalnız 3 ürün varsa */}
            {category.subcategories2 && category.subcategories2.length >= 3 && category.subcategories2[2] && (
              <div 
                className="bg-[#3A3B42] shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105 overflow-hidden"
                style={{
                  width: '335px',
                  height: '440px',
                  padding: '28px 24px'
                }}
              >
                <h3 className="text-xl font-bold text-white mb-4">{category.subcategories2[2].name}</h3>
                <p className="text-sm text-white mb-4">{category.subcategories2[2].desc}</p>
                <img 
                  src={`/assets/dataimg/${category.subcategories2[2].img}`} 
                  alt={category.subcategories2[2].name}
                  className="w-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
            )}
          </div>
          )}
        </div>
      ))}
  
    </div>
  )
}

export default Poco