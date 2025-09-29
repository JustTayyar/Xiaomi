import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Error() {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen flex bg-white overflow-hidden">
      {/* Left orange panel */}
      <div className="w-[70%] hidden md:flex flex-col items-start justify-center bg-orange-500 text-white p-12">
        <h1 className="text-8xl font-extrabold">404</h1>
        <h2 className="mt-4 text-3xl font-semibold">Səhifə tapılmadı</h2>
        <p className="mt-3 text-lg">Üzr istəyirik, axtardığınız səhifə ya mövcud deyil, ya da problem sizin axtarışınızla bağlıdır.   </p>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-white text-orange-500 rounded-lg font-medium hover:opacity-90 transition"
          >
            Geri qaytar
          </button>

          <Link
            to="/homepage"
            className="px-6 py-3 border border-white rounded-lg text-white font-medium hover:bg-white/10 transition"
          >
            Ana səhifə
          </Link>
        </div>

        <p className="mt-6 text-sm text-white/80">URL-ni yoxlayın və ya ana səhifəyə qayıdın.</p>
      </div>

      {/* Right content (visible on all sizes) */}
      <div className="flex-1 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-2xl text-center md:text-left">
          {/* On small screens show orange header area */}
          <div className="md:hidden bg-orange-500 text-white rounded-lg p-6 mb-6">
            <h1 className="text-6xl font-extrabold">404</h1>
            <h2 className="mt-2 text-xl font-semibold">Səhifə tapılmadı</h2>
          </div>

          <p className="text-gray-700 text-lg mb-6">Üzr istəyirik — axtardığınız səhifə mövcud deyil və ya köçürülüb.</p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition"
            >
              Geri qaytar
            </button>

            <Link
              to="/homepage"
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-800 bg-white font-medium hover:bg-gray-100 transition"
            >
              Ana səhifə
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center md:justify-end">
            <img
              src="/assets/dataimg/bnr.jpg"
              alt="error illustration"
              className="w-full max-w-md object-cover rounded-lg shadow-lg"
              onError={(e) => { e.target.src = '/assets/dataimg/logo.png' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Error