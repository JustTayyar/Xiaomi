import React from 'react'
import SmartHome from '../components/SmartHome'
import SmartHomeSwiper from '../components/SmartHomeSwiper'

function SmartHomePage() {
  return (
    <div className="pt-[55px]">
      <SmartHomeSwiper/>
      <SmartHome/>
    </div>
  )
}

export default SmartHomePage