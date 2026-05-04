import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center relative overflow-hidden">
      
      {/* الگوی نقطه‌چین در پس‌زمینه */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-amber-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-200 rounded-full blur-3xl"></div>
      </div>

      {/* محتوای اصلی */}
      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="text-center animate-fadeIn">
          
          {/* آیکون بزرگ بالای متن */}
          <div className="text-6xl md:text-8xl mb-6 inline-block">
            🏺
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-800 dark:text-white drop-shadow-lg">
            {t('welcome')}
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-200 mb-6 md:mb-8 px-4 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
          
          <button 
            onClick={() => navigate('/products')}
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-3 md:px-10 md:py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base font-semibold transform hover:scale-105"
          >
            🛍️ {t('start')}
          </button>

          {/* سه آیکون تزیینی پایین */}
          <div className="flex justify-center gap-8 mt-12 text-3xl text-gray-400 dark:text-gray-500">
            <span>🎨</span>
            <span>🏺</span>
            <span>✨</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home