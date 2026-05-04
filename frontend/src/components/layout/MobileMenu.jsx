import { useEffect } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../LanguageSwitcher'
import { useTheme } from '../../context/ThemeContext'

const MobileMenu = ({ isOpen, onClose, menuItems }) => {
  const { t } = useTranslation()
  const { darkMode, toggleTheme } = useTheme()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <>
      {/* اوورلی تیره پشت منو */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 z-50 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />

      {/* سایدبار منو از سمت راست */}
      <div
        className={`fixed top-0 right-0 h-full w-64 sm:w-80 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-2xl z-50 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* هدر سایدبار */}
        <div className="flex justify-between items-center p-4 border-b border-amber-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏺</span>
            <span className="font-bold text-gray-800 dark:text-white">منو</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* آیتم‌های منو */}
        <div className="p-4 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 font-medium"
              onClick={onClose}
            >
              <span className="text-xl">{item.icon || '📄'}</span>
              <span>{item.name}</span>
            </a>
          ))}
        </div>

        {/* دکمه‌های Language و Dark Mode داخل منو */}
        <div className="p-4 border-t border-amber-200 dark:border-gray-700 mt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">تنظیمات</span>
            <div className="flex gap-3">
              <LanguageSwitcher />
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-white transition-all duration-300 hover:scale-110"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>

        {/* فوتر سایدبار */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-amber-200 dark:border-gray-700">
          <div className="flex justify-center gap-4 text-xs text-gray-500 dark:text-gray-400">
            <span>🏺 ArtisanMarket</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default MobileMenu