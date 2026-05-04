import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ProductCard from '../components/ProductCard'
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline'

// دیتای موقت برای تست (بعداً از API میاد)
const sampleProducts = [
  { id: 1, title: 'کاسه سفالی دست‌ساز', category: 'سفال', price: 350000, oldPrice: 450000, discount: 22, image: 'https://placehold.co/400x400/amber-200/white?text=🏺' },
  { id: 2, title: 'تابلو فرش نفیس', category: 'فرش', price: 1250000, oldPrice: null, discount: null, image: 'https://placehold.co/400x400/red-200/white?text=🖼️' },
  { id: 3, title: 'دستبند نقره', category: 'زیورآلات', price: 280000, oldPrice: 350000, discount: 20, image: 'https://placehold.co/400x400/gray-200/white?text=💍' },
  { id: 4, title: 'گلیم کردستان', category: 'نساجی', price: 890000, oldPrice: null, discount: null, image: 'https://placehold.co/400x400/green-200/white?text=🧶' },
  { id: 5, title: 'قلم زنی روی مس', category: 'صنایع فلزی', price: 520000, oldPrice: 650000, discount: 20, image: 'https://placehold.co/400x400/orange-200/white?text=🔨' },
  { id: 6, title: 'سفره کردی', category: 'نساجی', price: 420000, oldPrice: null, discount: null, image: 'https://placehold.co/400x400/blue-200/white?text=🧣' },
]

const categories = ['همه', 'سفال', 'فرش', 'زیورآلات', 'نساجی', 'صنایع فلزی']

const Products = () => {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('همه')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [sortBy, setSortBy] = useState('newest')

  // فیلتر محصولات بر اساس دسته
  const filteredProducts = selectedCategory === 'همه'
    ? sampleProducts
    : sampleProducts.filter(p => p.category === selectedCategory)

  // مرتب‌سازی محصولات
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    return a.id - b.id
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* عنوان صفحه */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          🛍️ {t('products')}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          بهترین محصولات صنایع دستی ایران را کشف کنید
        </p>
      </div>

      {/* نوار فیلتر و مرتب‌سازی */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        {/* دکمه فیلتر موبایل */}
        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300"
          >
            <FunnelIcon className="h-5 w-5" />
            فیلتر
          </button>

          {/* دسته‌بندی‌ها (دسکتاپ) */}
          <div className="hidden md:flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-amber-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* مرتب‌سازی */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300 border-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="newest">جدیدترین</option>
          <option value="price-asc">ارزان‌ترین</option>
          <option value="price-desc">گران‌ترین</option>
        </select>
      </div>

      {/* فیلتر موبایل (کشویی) */}
      {isFilterOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
          <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-2xl p-4 animate-slideUp">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">دسته‌بندی</h3>
              <button onClick={() => setIsFilterOpen(false)}>
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat)
                    setIsFilterOpen(false)
                  }}
                  className={`px-4 py-2 rounded-full ${
                    selectedCategory === cat
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* لیست محصولات */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400">محصولی یافت نشد</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Products