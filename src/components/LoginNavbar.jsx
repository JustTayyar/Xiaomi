import React from 'react'

function LoginNavbar() {
  return (
    <div className="flex justify-between items-center mb-8">
      {/* Left - Logo + Xiaomi Account */}
      <div className="flex items-center gap-3">
        <img 
          src="/assets/dataimg/logo.png" 
          alt="Xiaomi Logo" 
          className="h-8"
        />
        <span className="text-white text-lg font-medium">Xiaomi Account</span>
      </div>

      {/* Right - Links */}
      <div className="flex items-center gap-1 text-gray-300 text-sm">
        <span className="hover:text-white cursor-pointer mr-5">User Agreement</span>
        <span className="hover:text-white cursor-pointer mr-5">Privacy Policy</span>
        <span className="hover:text-white cursor-pointer mr-5">Need help?</span>
        <span className="mx-2">|</span>
        <span className="hover:text-white cursor-pointer">Select Your Language</span>
      </div>
    </div>
  )
}

export default LoginNavbar
