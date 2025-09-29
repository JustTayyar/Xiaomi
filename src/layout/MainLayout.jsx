import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router'
import { DropdownProvider } from '../context/DropdownContext'

function MainLayout() {
  return (
    <DropdownProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main>
          <Outlet/>
        </main>
        <Footer />
      </div>
    </DropdownProvider>
  )
}

export default MainLayout
