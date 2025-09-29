import React from 'react'
import { SiXiaomi } from "react-icons/si";

function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 overflow-hidden">
      {/* Background animated elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-24 h-24 bg-white/5 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-20 left-32 w-40 h-40 bg-white/10 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-32 right-10 w-28 h-28 bg-white/5 rounded-full animate-bounce delay-700"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center">
        {/* Xiaomi logo with animation */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-white rounded-2xl animate-ping opacity-30"></div>
          <div className="relative bg-white rounded-2xl p-6 shadow-2xl">
            <SiXiaomi className="w-16 h-16 text-orange-600 animate-pulse" />
          </div>
        </div>

        {/* Brand name */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-wider animate-fade-in">
          XIAOMI
        </h1>

        {/* Loading spinner */}
        <div className="relative mb-8">
          <div className="w-20 h-20 border-4 border-white/30 rounded-full"></div>
          <div className="absolute top-0 left-0 w-20 h-20 border-4 border-transparent border-t-white rounded-full animate-spin"></div>
        </div>

        {/* Loading text */}
        <div className="text-white text-lg font-medium animate-pulse">
          <span className="inline-block animate-bounce">L</span>
          <span className="inline-block animate-bounce delay-100">o</span>
          <span className="inline-block animate-bounce delay-200">a</span>
          <span className="inline-block animate-bounce delay-300">d</span>
          <span className="inline-block animate-bounce delay-400">i</span>
          <span className="inline-block animate-bounce delay-500">n</span>
          <span className="inline-block animate-bounce delay-600">g</span>
          <span className="inline-block animate-bounce delay-700">.</span>
          <span className="inline-block animate-bounce delay-800">.</span>
          <span className="inline-block animate-bounce delay-900">.</span>
        </div>

        {/* Progress bar */}
        <div className="mt-8 w-64 h-2 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full animate-loading-bar"></div>
        </div>

        {/* Bottom text */}
        <p className="mt-8 text-white/80 text-sm font-light animate-fade-in-up">
          Innovation for everyone
        </p>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes loading-bar {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.9s ease-out;
        }
        
        .animate-loading-bar {
          animation: loading-bar 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

export default Loading