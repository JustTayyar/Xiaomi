import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/Datacontext';
import { MdKeyboardArrowRight } from "react-icons/md";

function MobileDropdown({ isOpen, onClose }) {
  const { products } = useData();
  const [activeSubcategory, setActiveSubcategory] = useState('Xiaomi Series');
  const [isPhonesOpen, setIsPhonesOpen] = useState(true);

  // Mobile kategorisini tapırıq
  const mobileCategory = products.find(cat => cat.title.toLowerCase() === 'mobile');
  
  // Əgər mobileCategory yoxdursa, return null
  if (!mobileCategory) return null;

  // Phones, Tablets, Laptops kategorilərini tapırıq
  const phonesCategory = mobileCategory.categories?.find(cat => 
    cat.name.toLowerCase().includes('phones')
  );
  const tabletsCategory = mobileCategory.categories?.find(cat => 
    cat.name.toLowerCase().includes('tablets')
  );
  const laptopsCategory = mobileCategory.categories?.find(cat => 
    cat.name.toLowerCase().includes('laptops')
  );

  // Hover funksiyaları
  const handleTabletsHover = () => {
    setActiveSubcategory('Tablets');
    setIsPhonesOpen(false);
  };

  const handleLaptopsHover = () => {
    setActiveSubcategory('Laptops');
    setIsPhonesOpen(false);
  };

  const handlePhonesHover = (subcategoryName) => {
    setActiveSubcategory(subcategoryName);
    setIsPhonesOpen(true);
  };
  let subcategories = [];
  let categoryName = '';
  
  if (activeSubcategory && activeSubcategory.includes('Xiaomi') || activeSubcategory.includes('Redmi') || activeSubcategory.includes('Poco')) {
    // Phones subcategories
    subcategories = phonesCategory?.subcategories || [];
    categoryName = phonesCategory?.name || 'Phones';
  } else if (activeSubcategory === 'Tablets') {
    // Tablets products
    subcategories = tabletsCategory?.subcategories || [];
    categoryName = 'Tablets';
  } else if (activeSubcategory === 'Laptops') {
    // Laptops products  
    subcategories = laptopsCategory?.subcategories || [];
    categoryName = 'Laptops';
  } else {
    // Default phones
    subcategories = phonesCategory?.subcategories || [];
    categoryName = phonesCategory?.name || 'Phones';
  }

  if (!mobileCategory) return null;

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
            
            {/* Phones kategorisi */}
            <div className="mb-6">
              <div className="inline-block">
                <button
                  className="text-lg font-semibold mb-1 text-left transition-colors duration-300 relative group cursor-pointer"
                  onClick={() => setIsPhonesOpen(!isPhonesOpen)}
                  onMouseEnter={() => setIsPhonesOpen(true)}
                >
                  <span className="text-[#191919] group-hover:text-orange-600 transition-colors duration-300">
                    {phonesCategory?.name || 'Phones'}
                  </span>
                  <span className="absolute bottom-0 left-0 h-0.5 bg-orange-600 transition-all duration-300 w-0 group-hover:w-full"></span>
                </button>
              </div>
              
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isPhonesOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <ul className="space-y-2">
                  {(phonesCategory?.subcategories || []).map((subcategory) => (
                    <li key={subcategory.id}>
                      <div className="inline-block">
                        <button
                          className={`text-left px-3 py-2 transition-colors duration-300 text-sm relative group cursor-pointer ${
                            activeSubcategory === subcategory.name
                              ? 'text-orange-600'
                              : 'text-gray-700 group-hover:text-orange-600'
                          }`}
                          onMouseEnter={() => handlePhonesHover(subcategory.name)}
                        >
                          <span className="relative inline-block">
                            {subcategory.name}
                            <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-600 transition-all duration-300 ${
                              activeSubcategory === subcategory.name ? 'w-full' : 'w-0 group-hover:w-full'
                            }`}></span>
                          </span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Tablets kategorisi */}
            <div className="mb-6">
              <div className="inline-block">
                <button
                  className={`text-lg font-semibold transition-colors duration-300 relative group cursor-pointer ${
                    activeSubcategory === 'Tablets' ? 'text-orange-600' : 'text-[#191919] group-hover:text-orange-600'
                  }`}
                  onMouseEnter={handleTabletsHover}
                >
                  Tablets
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-600 transition-all duration-300 ${
                    activeSubcategory === 'Tablets' ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </button>
              </div>
            </div>
            
            {/* Laptops kategorisi */}
            <div className="mb-4">
              <div className="inline-block">
                <button
                  className={`text-lg font-semibold transition-colors duration-300 relative group cursor-pointer ${
                    activeSubcategory === 'Laptops' ? 'text-orange-600' : 'text-[#191919] group-hover:text-orange-600'
                  }`}
                  onMouseEnter={handleLaptopsHover}
                >
                  Laptops
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-orange-600 transition-all duration-300 ${
                    activeSubcategory === 'Laptops' ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ tərəf - Məhsul kartları */}
        <div className="flex-1 overflow-y-auto">
          <div className="mt-[26px] ml-[22px] pr-6">
            {activeSubcategory ? (
              <div>
                
                {/* Məhsul kartları */}
                <div className="grid grid-cols-5 gap-4">
                  {(() => {
                    let products = [];
                    let displayLimit = 5;
                    
                    if (activeSubcategory === 'Tablets') {
                      products = tabletsCategory?.subcategories || [];
                      displayLimit = 5;
                    } else if (activeSubcategory === 'Laptops') {
                      products = laptopsCategory?.subcategories || [];
                      displayLimit = 3;
                    } else {
                      // Phones subcategories
                      const currentSubcategory = (phonesCategory?.subcategories || []).find(sub => sub.name === activeSubcategory);
                      products = currentSubcategory?.subcategories || [];
                      displayLimit = 5;
                    }
                    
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
                <div className="flex justify-end items-center space-x-4 mt-10">
                  {/* Accessories (Tablets və Laptops istisna olmaqla) */}
                  {activeSubcategory !== 'Tablets' && activeSubcategory !== 'Laptops' && (
                    <div className="flex items-center text-gray-600 text-sm font-medium">
                      <span>Accessories</span>
                      <MdKeyboardArrowRight className="ml-1 text-lg" />
                    </div>
                  )}
                  
                  {/* All Category */}
                  <Link 
                    to={`/category/mobile/${activeSubcategory.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={onClose}
                    className="flex items-center text-gray-600 text-sm font-medium hover:text-orange-600 transition-colors duration-200"
                  >
                    <span>
                      {activeSubcategory === 'Tablets' ? 'All Tablet' :
                       activeSubcategory === 'Laptops' ? 'All Laptop' :
                       `All ${activeSubcategory} `}
                    </span>
                    <MdKeyboardArrowRight className="ml-1 text-lg" />
                  </Link>
                </div>
                
                {/* Əgər məhsul yoxdursa */}
                {(() => {
                  let products = [];
                  
                  if (activeSubcategory === 'Tablets') {
                    products = tabletsCategory?.subcategories || [];
                  } else if (activeSubcategory === 'Laptops') {
                    products = laptopsCategory?.subcategories || [];
                  } else {
                    const currentSubcategory = (phonesCategory?.subcategories || []).find(sub => sub.name === activeSubcategory);
                    products = currentSubcategory?.subcategories || [];
                  }
                  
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

export default MobileDropdown;
