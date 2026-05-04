import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import LanguageSwitcher from '../LanguageSwitcher'
import LoginButton from '../LoginButton'
import { useTranslation } from 'react-i18next'
import { Bars3Icon } from '@heroicons/react/24/outline'
import MobileMenu from './MobileMenu'

const Header = () => {
  const { darkMode, toggleTheme } = useTheme()
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { name: t('home'), href: '/', icon: '🏠' },
    { name: t('products'), href: '/products', icon: '🛍️' },
    { name: t('about'), href: '/about', icon: '📖' },
    { name: t('contact'), href: '/contact', icon: '📞' },
  ]

  return (
    <>
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md sticky top-0 z-40 border-b border-amber-200/50 dark:border-gray-700/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* لوگو */}
            <a href="/" className="flex items-center gap-2 group">
              <span className="text-2xl md:text-3xl transition-transform group-hover:scale-110 duration-300">
                🏺
              </span>
              <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-amber-700 via-orange-600 to-amber-700 bg-clip-text text-transparent dark:from-amber-400 dark:via-orange-400 dark:to-amber-400">
                ArtisanMarket
              </span>
            </a>

            {/* منوی دسکتاپ */}
            <div className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors duration-200 font-medium"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* دکمه‌های سمت راست - PC */}
            <div className="hidden md:flex items-center gap-3">
              <LanguageSwitcher />
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-white transition-all duration-300 hover:scale-110 hover:shadow-md"
                aria-label="Toggle theme"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <LoginButton />
            </div>

            {/* دکمه‌های موبایل - فقط آیکون همبرگری و لاگین */}
            <div className="flex md:hidden items-center gap-2">
              <LoginButton />
              <button
                onClick={() => setIsMenuOpen(true)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200"
                aria-label="Menu"
              >
                <Bars3Icon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* منوی کشویی موبایل */}
      <MobileMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        menuItems={menuItems}
      />
    </>
  )
}

export default Header