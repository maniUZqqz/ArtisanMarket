import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      "welcome": "Welcome to ArtisanMarket",
      "subtitle": "Discover the finest Persian handicrafts here",
      "start": "Get Started",
      "home": "Home",
      "products": "Products",
      "about": "About Us",
      "contact": "Contact"
    }
  },
  fa: {
    translation: {
      "welcome": "به آرتیزن مارکت خوش آمدید",
      "subtitle": "بهترین صنایع دستی ایرانی را اینجا پیدا کنید",
      "start": "شروع کنید",
      "home": "خانه",
      "products": "محصولات",
      "about": "درباره ما",
      "contact": "تماس با ما"
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'fa',
    fallbackLng: 'fa',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n