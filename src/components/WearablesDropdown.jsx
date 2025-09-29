import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/Datacontext';
import { MdKeyboardArrowRight } from "react-icons/md";

function WearablesDropdown({ isOpen, onClose }) {
  const { products } = useData();
  const [activeCategory, setActiveCategory] = useState('Smart Watches');

  // Wearables kategorisini tapırıq
  const wearablesCategory = products.find(cat => cat.title.toLowerCase() === 'wearables');
  
  // Əgər wearablesCategory yoxdursa, return null
  if (!wearablesCategory) return null;

  // Hover funksiyaları
  const handleCategoryHover = (categoryName) => {
    setActiveCategory(categoryName);
  };

  return (
    <div 
      className={`fixed top-16 left-0 right-0 w-full bg-white z-[100] overflow-hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'h-[472px] opacity-100 shadow-xl' : 'h-0 opacity-0'
      }`}
      onMouseLeave={isOpen ? onClose : undefined}
    >
      <div className="flex h-full">
        {/* Sol tərəf - Kategoriyalar */}
        <div className="w-[180px]  p-6 flex-shrink-0">
          <div className="mb-6">
            
            {/* Wearables kategoriyaları */}
            {(wearablesCategory?.categories || []).map((category) => (
              <div key={category.id} className="mb-6">
                <div className="inline-block">
                  <button
                    className={`text-base font-semibold transition-colors duration-300 relative group cursor-pointer ${
                      activeCategory === category.name ? 'text-orange-600' : 'text-[#191919] group-hover:text-orange-600'
                    }`}
                    onMouseEnter={() => handleCategoryHover(category.name)}
                  >
                    {category.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-600 transition-all duration-300 ${
                      activeCategory === category.name ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </button>
                </div>
              </div>
            ))}
            
          </div>
        </div>

        {/* Sağ tərəf - Məhsul kartları */}
        <div className="flex-1 overflow-y-auto">
          <div className="mt-[26px] ml-[22px] pr-6">
            {activeCategory ? (
              <div>
                
                {/* Məhsul kartları */}
                <div className="grid grid-cols-5 gap-4">
                  {(() => {
                    // Aktiv kateqoriyaya görə məhsulları alırıq
                    const currentCategory = (wearablesCategory?.categories || []).find(cat => cat.name === activeCategory);
                    const products = currentCategory?.subcategories || [];
                    const displayLimit = 5;
                    
                    return products.slice(0, displayLimit).map((product) => (
                      <div 
                        key={product.id}
                        className="w-full h-[270px] bg-gray-50 rounded-lg p-4 transition-colors duration-200 cursor-pointer flex flex-col text-center"
                      >
                        <div className="flex-1 mb-3 overflow-hidden rounded-md">
                          <img 
                            src={`/assets/dataimg/${product.img}`}
                            alt={product.name}
                            className="w-full h-full object-cover hover:-translate-y-1 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = '/assets/dataimg/placeholder.png';
                            }}
                          />
                        </div>
                        <h5 className="text-sm font-medium text-[#191919] leading-tight text-center">
                          {product.name}
                        </h5>
                      </div>
                    ));
                  })()}
                </div>
                
                {/* Sol və sağ alt yazılar */}
                <div className="flex justify-end items-center space-x-4 mt-10">`
                  {/* Accessories (TWS Earphones istisna olmaqla) */}
                  {activeCategory !== 'TWS Earphones' && (
                    <div className="flex items-center text-gray-600 text-sm font-medium">
                      <span>Accessories</span>
                      <MdKeyboardArrowRight className="ml-1 text-lg" />
                    </div>
                  )}
                  
                  {/* All Category */}
                  <Link 
                    to={`/category/wearables/${activeCategory.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={onClose}
                    className="flex items-center text-gray-600 text-sm font-medium hover:text-orange-600 transition-colors duration-200"
                  >
                    <span>
                      All {activeCategory}
                    </span>
                    <MdKeyboardArrowRight className="ml-1 text-lg" />
                  </Link>
                </div>
                
                {/* Əgər məhsul yoxdursa */}
                {(() => {
                  const currentCategory = (wearablesCategory?.categories || []).find(cat => cat.name === activeCategory);
                  const products = currentCategory?.subcategories || [];
                  
                  if (products.length === 0) {
                    return (
                      <div className="text-center py-8">
                        <p className="text-gray-500">Bu kateqoriyada məhsul tapılmadı</p>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500 text-center">
                  Sol tərəfdən kateqoriya seçin
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WearablesDropdown;
