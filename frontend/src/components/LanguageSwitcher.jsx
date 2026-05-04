import { useTranslation } from 'react-i18next'
import { LanguageIcon } from '@heroicons/react/24/outline'

const LanguageSwitcher = () => {
  const { i18n } = useTranslation()
  
  const toggleLanguage = () => {
    const newLang = i18n.language === 'fa' ? 'en' : 'fa'
    i18n.changeLanguage(newLang)
    localStorage.setItem('language', newLang)
    
    if (newLang === 'fa') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'fa'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = 'en'
    }
  }

  return (
    <button
      onClick={toggleLanguage}
      className="p-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-white transition-all duration-300 hover:scale-110 hover:shadow-md flex items-center justify-center gap-1"
      title={i18n.language === 'fa' ? 'English' : 'فارسی'}
    >
      <LanguageIcon className="h-5 w-5" />
      <span className="text-xs font-medium hidden sm:inline">
        {i18n.language === 'fa' ? 'EN' : 'FA'}
      </span>
    </button>
  )
}

export default LanguageSwitcher