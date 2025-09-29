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

  // URL formatlamaq function - sadə və düzgün
  const formatUrlSlug = (name) => {
    // Create URL-friendly slug (lowercase, spaces -> -, remove special chars)
    return name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  };
  
  // Debug
  console.log('SmartHomeDropdown - Available categories:', categories.map(c => c.name));
  categories.forEach(cat => {
    console.log(`Category ${cat.name} has ${cat.subcategories?.length || 0} subcategories`);
    if (cat.subcategories) {
      cat.subcategories.forEach(sub => {
        console.log(`  - ${sub.name} -> URL: /category/smart-home/${formatUrlSlug(sub.name)} (${sub.subcategories?.length || 0} products)`);
      });
    }
  });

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
