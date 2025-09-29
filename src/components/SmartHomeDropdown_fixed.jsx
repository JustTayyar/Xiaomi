import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/Datacontext';

function SmartHomeDropdown({ isOpen, onClose }) {
  const { products } = useData();

  // Smart Home kategorisini tapırıq
  const smartHomeCategory = products.find(cat => cat.title.toLowerCase() === 'smart home');
  
  // Əgər smartHomeCategory yoxdursa, return null
  if (!smartHomeCategory) return null;

  const categories = smartHomeCategory?.categories || [];

  // URL formatlamaq function
  const formatUrlSlug = (name) => {
    return name.toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/\//g, '-')
      .replace(/&/g, '')
      .replace(/[^\w-]/g, '')
      .trim();
  };

  return (
    <div 
      className={`fixed top-16 left-0 right-0 w-full bg-white z-[100] overflow-hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'h-[472px] opacity-100 shadow-xl' : 'h-0 opacity-0'
      }`}
      onMouseLeave={isOpen ? onClose : undefined}
    >
      <div className="h-full p-8">
        
        {/* 5 Div Grid Layout */}
        <div className="grid grid-cols-5 gap-8 h-full">
          
          {/* Div 1: TVs & HA + Kitchen Appliance */}
          <div className="space-y-6">
            {categories.filter(cat => 
              cat.name === 'TVs & HA' || cat.name === 'Kitchen Appliance'
            ).map((category) => (
              <div key={category.id}>
                <Link 
                  to="/smart-home"
                  onClick={onClose}
                  className="text-lg font-semibold text-[#191919] hover:text-orange-600 transition-colors duration-300 mb-3 inline-block"
                >
                  {category.name}
                </Link>
                <ul className="space-y-2">
                  {(category.subcategories || []).map((subcategory) => (
                    <li key={subcategory.id}>
                      <Link 
                        to={`/category/smart-home/${formatUrlSlug(subcategory.name)}`}
                        onClick={onClose}
                        className="text-sm text-gray-700 hover:text-orange-600 transition-colors duration-300"
                      >
                        {subcategory.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Div 2: Environment Appliance + Smart Lightings */}
          <div className="space-y-6">
            {categories.filter(cat => 
              cat.name === 'Environment Appliance' || cat.name === 'Smart Lightings'
            ).map((category) => (
              <div key={category.id}>
                <Link 
                  to="/smart-home"
                  onClick={onClose}
                  className="text-lg font-semibold text-[#191919] hover:text-orange-600 transition-colors duration-300 mb-3 inline-block"
                >
                  {category.name}
                </Link>
                <ul className="space-y-2">
                  {(category.subcategories || []).map((subcategory) => (
                    <li key={subcategory.id}>
                      <Link 
                        to={`/category/smart-home/${formatUrlSlug(subcategory.name)}`}
                        onClick={onClose}
                        className="text-sm text-gray-700 hover:text-orange-600 transition-colors duration-300"
                      >
                        {subcategory.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Div 3, 4, 5: Qalan kateqoriyalar ayrı-ayrı */}
          {categories.filter(cat => 
            !['TVs & HA', 'Kitchen Appliance', 'Environment Appliance', 'Smart Lightings'].includes(cat.name)
          ).map((category, index) => (
            <div key={category.id} className="space-y-6">
              <div>
                <Link 
                  to="/smart-home"
                  onClick={onClose}
                  className="text-lg font-semibold text-[#191919] hover:text-orange-600 transition-colors duration-300 mb-3 inline-block"
                >
                  {category.name}
                </Link>
                <ul className="space-y-2">
                  {(category.subcategories || []).map((subcategory) => (
                    <li key={subcategory.id}>
                      <Link 
                        to={`/category/smart-home/${formatUrlSlug(subcategory.name)}`}
                        onClick={onClose}
                        className="text-sm text-gray-700 hover:text-orange-600 transition-colors duration-300"
                      >
                        {subcategory.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          
        </div>
        
      </div>
    </div>
  );
}

export default SmartHomeDropdown;
