import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import allDataBase from '../data/data';
import Card from '../components/Card';
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

const CategoryProductListing = () => {
  const { category, type } = useParams();
  console.log('CategoryProductListing route params -> category:', category, 'type:', type);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(24);
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
      // Rout parametri ve data başlıqlarını müqayisə etmək üçün normallaşdırma funksiyası (qeyri-alfanumerik simvolları silir)
      const normalize = (s) => s?.toString().toLowerCase().replace(/[^a-z0-9]/g, '') || '';
      const normalizedCategory = normalize(category);

      // Kateqoriya tapırıq (smart-home vs Smart Home uyğunsuzluğu normallaşdırma ilə həll edilir)
      const mainCategory = allDataBase.find(cat => normalize(cat.title) === normalizedCategory);

      if (!mainCategory) {
        console.warn('CategoryProductListing: mainCategory not found for', category);
        return;
      }

    let allProducts = [];

  if (normalizedCategory === 'mobile') {
      const typeFormatted = type?.replace(/-/g, ' ').toLowerCase();

      if (typeFormatted === 'xiaomi series') {
        const phonesCategory = mainCategory.categories?.find(cat => 
          cat.name.toLowerCase().includes('phones')
        );
        const xiaomiSeries = phonesCategory?.subcategories?.find(sub => 
          sub.name.toLowerCase().includes('xiaomi series')
        );
        allProducts = xiaomiSeries?.subcategories || [];
        
      } else if (typeFormatted === 'redmi series') {
        const phonesCategory = mainCategory.categories?.find(cat => 
          cat.name.toLowerCase().includes('phones')
        );
        const redmiSeries = phonesCategory?.subcategories?.find(sub => 
          sub.name.toLowerCase().includes('redmi series')
        );
        allProducts = redmiSeries?.subcategories || [];
        
      } else if (typeFormatted === 'poco series') {
        const phonesCategory = mainCategory.categories?.find(cat => 
          cat.name.toLowerCase().includes('phones')
        );
        const pocoSeries = phonesCategory?.subcategories?.find(sub => 
          sub.name.toLowerCase().includes('poco series')
        );
        allProducts = pocoSeries?.subcategories || [];
        
      } else if (typeFormatted === 'tablets') {
        const tabletsCategory = mainCategory.categories?.find(cat => 
          cat.name.toLowerCase().includes('tablets')
        );
        allProducts = tabletsCategory?.subcategories || [];
        
      } else if (typeFormatted === 'laptops') {
        const laptopsCategory = mainCategory.categories?.find(cat => 
          cat.name.toLowerCase().includes('laptops')
        );
        allProducts = laptopsCategory?.subcategories || [];
      }
      
  } else if (normalizedCategory === 'wearables') {
      const typeFormatted = type?.replace(/-/g, ' ').toLowerCase();
      const targetCategory = mainCategory.categories?.find(cat => 
        cat.name.toLowerCase().includes(typeFormatted) ||
        cat.name.toLowerCase().replace(/\s+/g, '') === typeFormatted?.replace(/\s+/g, '')
      );
      allProducts = targetCategory?.subcategories || [];
      
  } else if (normalizedCategory === 'poco') {
      const typeFormatted = type?.replace(/-/g, ' ').toLowerCase();
      const targetCategory = mainCategory.categories?.find(cat => 
        cat.name.toLowerCase().includes(typeFormatted) ||
        cat.name.toLowerCase().replace(/\s+/g, '') === typeFormatted?.replace(/\s+/g, '')
      );
      allProducts = targetCategory?.subcategories || [];
      
    } else if (normalizedCategory === 'lifestyle') {
      // Lifestyle - həm üst səviyyə kateqoriyasını (məs. "Outdoors") həm də daxili subkateqoriyasını (məs. "Scooters") dəstəkləyir
      const typeFormatted = type?.replace(/-/g, ' ').toLowerCase().trim();
      console.log('Debug Lifestyle: type parametri:', type, 'formatlanmış:', typeFormatted);

      // 1) Əvvəlcə üst səviyyə kateqoriya uyğunluğunu yoxla (categoryItem.name === typeFormatted)
      const topLevel = (mainCategory.categories || []).find(ci => {
        const ciName = ci.name.toLowerCase().trim();
        return ciName === typeFormatted || ciName.replace(/\s+/g, '') === typeFormatted.replace(/\s+/g, '');
      });

      if (topLevel) {
        // Bu üst səviyyə kateqoriya altındakı bütün məhsulları düzləşdir: hər daxili qrup öz subcategories massivini malikdir
        const flattened = [];
        for (const innerGroup of topLevel.subcategories || []) {
          if (Array.isArray(innerGroup.subcategories) && innerGroup.subcategories.length > 0) {
            flattened.push(...innerGroup.subcategories);
          }
        }
        allProducts = flattened;
      }

      // 2) Əger üst seviyye uyğunluq yoxdursa, daxili-subkateqoriya dəqiq uyğunluğunu yoxla (mövcud davranış)
      if ((allProducts || []).length === 0) {
        for (const categoryItem of mainCategory.categories || []) {
          for (const subcategory of categoryItem.subcategories || []) {
            const subcatName = subcategory.name.toLowerCase().trim();
            if (subcatName === typeFormatted) {
              allProducts = subcategory.subcategories || [];
              break;
            }
          }
          if (allProducts.length > 0) break;
        }
      }

      // 3) eger hele de boşdursa çevik uyğunlaşdırma
      if (allProducts.length === 0) {
        const simplifiedType = typeFormatted.replace(/[^a-z0-9]/g, '');
        for (const categoryItem of mainCategory.categories || []) {
          for (const subcategory of categoryItem.subcategories || []) {
            const simplifiedSubcat = (subcategory.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            if (simplifiedSubcat.includes(simplifiedType) || simplifiedType.includes(simplifiedSubcat)) {
              allProducts = subcategory.subcategories || [];
              break;
            }
          }
          if (allProducts.length > 0) break;
        }
      }

      console.log('Lifestyle ümumi tapılan məhsullar:', allProducts.length);

    }
     else if (normalizedCategory === 'smarthome') {
      // Smart Home - subkateqoriya tapma məntiqi
      const typeFormatted = type?.replace(/-/g, ' ').toLowerCase().trim();
      
      // Bütün kateqoriyalar və subkateqoriyalar üzərindən keç
      for (const categoryItem of mainCategory.categories || []) {
        console.log(`Kateqoriya yoxlanılır: ${categoryItem.name} - ${categoryItem.subcategories?.length || 0} subkateqoriya ilə`);
        
        for (const subcategory of categoryItem.subcategories || []) {
          const subcatName = subcategory.name.toLowerCase().trim();
          console.log(`  Subkateqoriya yoxlanılır: "${subcategory.name}" -> "${subcatName}" (${subcategory.subcategories?.length || 0} məhsul)`);
          
          // Dəqiq uyğunluq - Smart Home üçün məhsullar subcategory.subcategories-də olur
          if (subcatName === typeFormatted) {
            console.log(`  ✓ UYĞUNLUQ TAPILDI: ${subcategory.name}`);
            console.log(`  Məhsullar:`, subcategory.subcategories?.length || 0);
            allProducts = subcategory.subcategories || [];
            console.log(`  İlk məhsul:`, allProducts[0]?.name);
            break;
          }
        }
        if (allProducts.length > 0) break;
      }
      
      console.log('Ümumi tapılan məhsullar:', allProducts.length);
      
      // Əger deqiq uyğunluqla məhsul tapılmadısa, daha çevik yanaşma ile cehd et
      if (allProducts.length === 0) {
        console.log('Dəqiq uyğunluq tapılmadı, daha çevik uyğunlaşdırma cəhd edilir...');
        
        // Birinci cəhd: Sözləri fərqli sırada və ya qismən uyğunluqla cəhd et
        for (const categoryItem of mainCategory.categories || []) {
          for (const subcategory of categoryItem.subcategories || []) {
            // typeFormatted-dakı bütün sözləri al
            const typeWords = typeFormatted.split(' ');
            const subcatName = subcategory.name.toLowerCase();
            
            // Əksər sözlərin uyğun olub olmadığını yoxla
            const matchCount = typeWords.filter(word => subcatName.includes(word)).length;
            const matchRatio = matchCount / typeWords.length;
            
            console.log(`  ${subcategory.name} yoxlanılır - Uyğunluq nisbəti: ${matchRatio}`);
            
            if (matchRatio >= 0.5 || subcatName.includes(typeFormatted) || typeFormatted.includes(subcatName)) {
              console.log(`  ✓ ÇEVİK UYĞUNLUQ TAPILDI: ${subcategory.name}`);
              console.log(`  Məhsullar:`, subcategory.subcategories?.length || 0);
              allProducts = subcategory.subcategories || [];
              break;
            }
          }
          if (allProducts.length > 0) break;
        }
        
        // İkinci cəhd: Əger hele de uyğunluq yoxdursa, xüsusi simvolları ve boşluqları çıxararaq cehd et
        if (allProducts.length === 0) {
          const simplifiedType = typeFormatted.replace(/[^a-z0-9]/g, '');
          console.log('Sadələşdirilmiş type ilə cəhd edilir:', simplifiedType);
          
          for (const categoryItem of mainCategory.categories || []) {
            for (const subcategory of categoryItem.subcategories || []) {
              const simplifiedSubcat = subcategory.name.toLowerCase().replace(/[^a-z0-9]/g, '');
              
              if (simplifiedSubcat.includes(simplifiedType) || simplifiedType.includes(simplifiedSubcat)) {
                console.log(`  ✓ SADƏLƏŞDİRİLMİŞ UYĞUNLUQ TAPILDI: ${subcategory.name}`);
                allProducts = subcategory.subcategories || [];
                break;
              }
            }
            if (allProducts.length > 0) break;
          }
        }
        
        console.log('Çevik uyğunlaşdırmadan sonra, ümumi tapılan məhsullar:', allProducts.length);
      }
    }

    setProducts(allProducts);
    setCurrentPage(1);

    // Yeni kateqoriya/tipe keçdikde səhifenin yuxarısından başlamasını temin et
    // Mezmunun derhal yuxarıda görünmesi üçün ani sürüşmə istifade et
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [category, type]);

  // Səhifələmə
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(products.length / productsPerPage);

  const handlePageChange = async (pageNumber) => {
    setPageLoading(true);
    
    // Səhifələmə yükləməsi üçün kiçik gecikdirmə
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPageLoading(false);
  };

  // Başlıq formatı
  const formatTitle = (type, category) => {
    if (category?.toLowerCase() === 'smart-home') {
      // Smart Home üçün xüsusi formatımız
      return type?.replace(/-/g, ' ').split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ');
    }
    
    const typeFormatted = type?.replace(/-/g, ' ').split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    
    return typeFormatted;
  };

  return (
    <div className="bg-[#F7F7F7] min-h-screen pt-[55px]">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">
          {formatTitle(type, category)}
        </h1>
        
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Bu kategoriyada məhsul tapılmadı.</p>
          </div>
        ) : (
          <>
            
            {/* Yükləmə Overlay ilə Məhsul Şəbəkəsi */}
            <div className="relative">
              {pageLoading && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Məhsullar yüklənir...</p>
                  </div>
                </div>
              )}
              
              <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-opacity duration-300 ${
                pageLoading ? 'opacity-50' : 'opacity-100'
              }`}>
                {currentProducts.map((product, index) => (
                  <Card key={index} product={product} />
                ))}
              </div>
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1 || pageLoading}
                    className="px-2.5 py-3 bg-black text-white hover:text-black cursor-pointer rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center transition-all duration-200"
                  >
                    {pageLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-0.5"></div>
                    ) : (
                      <FaAngleLeft className="mr-0.5" />
                    )}
                  </button>

                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => handlePageChange(index + 1)}
                      disabled={pageLoading}
                      className={`px-4 py-2 rounded text-xl font-bold transition-all duration-200 disabled:cursor-not-allowed ${
                        currentPage === index + 1
                          ? 'text-orange-600'
                          : 'text-black hover:text-orange-500'
                      } ${pageLoading ? 'opacity-50' : ''}`}
                    >
                      {index + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages || pageLoading}
                    className="px-2.5 py-3 bg-black text-white hover:text-black cursor-pointer rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center transition-all duration-200"
                  >
                    {pageLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin ml-0.5"></div>
                    ) : (
                      <FaAngleRight className="ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryProductListing;
