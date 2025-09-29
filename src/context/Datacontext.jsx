import React, { createContext, useState, useEffect, useContext } from 'react'
import { getAllProducts } from '../services/ProductService';

const DataContext = createContext();

function DataProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const delay = Math.random() * 1000 + 500; 
        await new Promise(resolve => setTimeout(resolve, delay));
        const data = await getAllProducts();
        console.log('Yüklənən datalar:', data);
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <DataContext.Provider value={{ products, loading }}>
      {children}
    </DataContext.Provider>
  )
}

// Custom hook context-i istifadə etmək üçün
function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

export { DataProvider, DataContext, useData }