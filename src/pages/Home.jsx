import React from 'react'
import MainLayout from '../layout/MainLayout'
import CenterSection from '../components/CenterSection'
import SwiperEra from '../components/SwiperEra'
import XSupport from '../components/XSupport'
import SwiperComponent from '../components/SwiperComponent'

function Home() {
  return (
      <div className="pt-[55px]">
        <SwiperComponent />
        <CenterSection />
        <SwiperEra />
        <XSupport />
      </div>
  )
}

export default Home