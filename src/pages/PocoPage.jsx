import React from 'react'
import Poco from '../components/Poco'
import PocoHeader from '../components/PocoHeader'
import PocoFooter from '../components/PocoFooter'
import PocoSwiper from '../components/PocoSwiper'
import { useDropdown } from '../context/DropdownContext'

function PocoPage() {
  const { hasActiveDropdown } = useDropdown();
  
  return (
    <div className="pt-[65px]">
      <PocoHeader hasActiveDropdown={hasActiveDropdown}/>
       <PocoSwiper/>
      <Poco/>
      <PocoFooter/> 
    </div>
  )
}

export default PocoPage