import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/Datacontext';
import { MdKeyboardArrowRight } from "react-icons/md";

function PocoDropdown({ isOpen, onClose }) {
  const { products } = useData();
  const [activeCategory, setActiveCategory] = useState('POCO F Series');

  // POCO kategorisini tapırıq
  const pocoCategory = products.find(cat => cat.title.toLowerCase() === 'poco');
  
  // Əgər pocoCategory yoxdursa, return null
  if (!pocoCategory) return null;

  // Hover funksiyaları
  const handleCategoryHover = (categoryName) => {
    setActiveCategory(categoryName);
  };

  const formatUrlSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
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
        <div className="w-[180px]   p-6 flex-shrink-0">
          <div className="mb-6">
            
            {/* POCO kategoriyaları */}
            {(pocoCategory?.categories || []).filter(category => category.id !== 5).map((category) => (
              <div key={category.id} className="mb-6">
                <div className="inline-block">
                  <Link
                    to={`/poco#${formatUrlSlug(category.name)}`}
                    onClick={onClose}
                    onMouseEnter={() => handleCategoryHover(category.name)}
                    className={`text-base font-semibold transition-colors duration-300 relative group ${
                      activeCategory === category.name ? 'text-orange-600' : 'text-[#191919] group-hover:text-orange-600'
                    }`}
                  >
                    {category.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-600 transition-all duration-300 ${
                      activeCategory === category.name ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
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
                    const currentCategory = (pocoCategory?.categories || []).find(cat => cat.name === activeCategory);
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
                
                {/* "All ... Series" yazısı - sağ alt */}
                <div className="flex justify-end items-center space-x-4 mt-10">
                  {/* POCO AIot Products */}
                  <div className="flex items-center text-gray-600 text-sm font-medium">
                    <span>POCO AIot Products</span>
                    <MdKeyboardArrowRight className="ml-1 text-lg" />
                  </div>
                  
                  {/* All Category */}
                  <Link 
                    to="/poco"
                    onClick={onClose}
                    className="flex items-center text-gray-600 text-sm font-medium hover:text-orange-600 transition-colors duration-200"
                  >
                    <span>
                      All POCO
                    </span>
                    <MdKeyboardArrowRight className="ml-1 text-lg" />
                  </Link>
                </div>
                
                {/* Əgər məhsul yoxdursa */}
                {(() => {
                  const currentCategory = (pocoCategory?.categories || []).find(cat => cat.name === activeCategory);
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

export default PocoDropdown;
