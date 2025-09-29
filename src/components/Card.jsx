import React from 'react'
import ButtonN6 from './ButtonN6';

function Card({ product }) {
  // Əgər product yoxdursa, mehsul yoxdur
  if (!product) {
    return (
      <div>Mehsullariniz tapilmadi</div>
    );
  }

  return (
    <>
      <div 
        className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
        style={{ width: '365.200px', height: '564px' }}
      >
        {/* Card padding - yuxaridan 75px, asagidan 36px */}
        <div className="flex flex-col items-center justify-between h-full" style={{ paddingTop: '75px', paddingBottom: '36px' }}>
          <div className="flex flex-col items-center space-y-4 mt-4">
            <h2 className="text-xl font-semibold tracking-wide text-center line-clamp-2">
              {product.name.length > 30 ? product.name.slice(0, 20) + '...' : product.name}
            </h2>
            
            {/* ButtonN5 komponenti */}
            <ButtonN6 />
          </div>
          {/* Şəkil */}
          <div className="flex-shrink-0">
            <img 
              src={`/assets/dataimg/${product.img}`} 
              alt={product.name} 
              className="object-cover object-center bg-white" 
              style={{ width: '300px', height: '300px' }}
            />
          </div>
          
          {/* Məzmun - mərkəzləşdirilmiş */}
          
          
        </div>
      </div>
    </>
  )
}

export default Card