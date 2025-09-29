import React, { useEffect } from 'react';
import { Route, Routes, useLocation, Navigate } from 'react-router';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import MobilePage from './pages/MobilePage';
import WearablesPage from './pages/WearablesPage';
import SmartHomePage from './pages/SmartHomePage';
import LifestylePage from './pages/LifestylePage';
import PocoPage from './pages/PocoPage';
import SupportPage from './pages/SupportPage';
import Login from './components/Login';
import Error from './pages/Error';
import CategoryProductListing from './pages/CategoryProductListing';
import Loading from './components/Loading';
import { useData } from './context/Datacontext';

function App() {
  const location = useLocation();
  const { products, loading } = useData();

  // Dataları console-da görmək üçün
  console.log('App componentində datalar:', products);
  console.log('Loading vəziyyəti:', loading);

  // Route dəyişikliklərinə görə page title təyin et
  useEffect(() => {
    const path = location.pathname;
    
    if (path === '/homepage') {
      document.title = 'Xiaomi Global';
    } else if (path === '/mobile') {
      document.title = 'Mobile - Xiaomi';
    } else if (path === '/wearables') {
      document.title = 'Wearables - Xiaomi';
    } else if (path === '/smart-home') {
      document.title = 'Smart Home - Xiaomi';
    } else if (path === '/lifestyle') {
      document.title = 'Lifestyle - Xiaomi';
    } else if (path === '/poco') {
      document.title = 'POCO - Xiaomi';
    } else if (path === '/support') {
      document.title = 'Support - Xiaomi';
    } else if (path === '/login') {
      document.title = 'Login - Xiaomi';
    } else if (path.startsWith('/category/')) {
      document.title = 'Məhsullar - Xiaomi';
    } else {
      document.title = 'Səhifə tapılmadı - Xiaomi';
    }
  }, [location.pathname]);

  // Əgər loading true-dursa, Loading komponentini göstər
  if (loading) {
    return <Loading />;
  }

  return (
    <div className="app">
      <Routes>
        <Route path='/' element={<Navigate to="/homepage" replace />} />
        <Route path='/homepage' element={<MainLayout />}>
          <Route index element={<Home />} />
        </Route>
        <Route path='/' element={<MainLayout />}>
          <Route path='mobile' element={<MobilePage />} />
          <Route path='wearables' element={<WearablesPage />} />
          <Route path='smart-home' element={<SmartHomePage />} />
          <Route path='lifestyle' element={<LifestylePage />} />
          <Route path='poco' element={<PocoPage />} />
          <Route path='support' element={<SupportPage />} />
          <Route path='category/:category/:type' element={<CategoryProductListing />} />
        </Route>
        <Route path='login' element={<Login />} />
        <Route path='*' element={<Error />} />
      </Routes>
    </div>
  )
}

export default App
