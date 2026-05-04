import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  ShoppingCartIcon, 
  HeartIcon, 
  StarIcon, 
  TruckIcon, 
  ShieldCheckIcon, 
  ArrowPathIcon,
  MinusIcon,
  PlusIcon,
  ShareIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

// دیتای موقت برای تست (بعداً از API میاد)
const sampleProduct = {
  id: 1,
  title: 'کاسه سفالی دست‌ساز',
  titleEn: 'Handmade Pottery Bowl',
  category: 'سفال',
  price: 350000,
  oldPrice: 450000,
  discount: 22,
  images: [
    'https://placehold.co/600x600/amber-200/white?text=🏺+تصویر+۱',
    'https://placehold.co/600x600/amber-300/white?text=🏺+تصویر+۲',
    'https://placehold.co/600x600/amber-400/white?text=🏺+تصویر+۳',
  ],
  description: 'این کاسه سفالی دست‌ساز با بهترین کیفیت و با استفاده از خاک مرغوب و لعاب طبیعی ساخته شده است. هر قطعه کاملاً دست‌ساز و منحصر به فرد است.',
  features: [
    'جنس: سفال مرغوب',
    'ابعاد: قطر ۲۵ سانتی‌متر',
    'وزن: ۸۰۰ گرم',
    'قابل شستشو با دست',
    'مناسب برای غذاهای گرم و سرد'
  ],
  artist: {
    name: 'مریم کریمی',
    location: 'لاهیجان، ایران',
    experience: '۱۲ سال سابقه',
    avatar: 'https://placehold.co/100x100/amber-100/white?text=👩‍🎨'
  },
  reviews: [
    { id: 1, user: 'احمد رضایی', rating: 5, comment: 'کیفیت عالی، دقیقاً مشابه تصویر', date: '۱۴۰۳/۱۲/۱۵' },
    { id: 2, user: 'سارا محمدی', rating: 4, comment: 'خوب بود اما وزنش کمی زیاد بود', date: '۱۴۰۳/۱۲/۱۰' },
  ],
  inStock: true,
  sku: 'POT-1001'
}

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isLiked, setIsLiked] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  const product = sampleProduct

  const increaseQuantity = () => setQuantity(prev => Math.min(prev + 1, 10))
  const decreaseQuantity = () => setQuantity(prev => Math.max(prev - 1, 1))

  return (
    <div className="container mx-auto px-4 py-8">
      {/* دکمه بازگشت */}
      <button
        onClick={() => navigate('/products')}
        className="mb-6 flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:underline"
      >
        ← بازگشت به محصولات
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* گالری تصاویر */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === idx 
                    ? 'border-amber-500 shadow-lg' 
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`تصویر ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* اطلاعات محصول */}
        <div className="space-y-6">
          <div>
            <span className="text-sm text-amber-600 dark:text-amber-400">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-1">
              {i18n.language === 'fa' ? product.title : product.titleEn}
            </h1>
          </div>

          {/* امتیاز */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className={`h-5 w-5 ${i < 4 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 dark:text-gray-600'}`} />
              ))}
            </div>
            <span className="text-gray-500 dark:text-gray-400">(۱۲ نظر)</span>
          </div>

          {/* قیمت */}
          <div className="border-t border-b border-gray-200 dark:border-gray-700 py-4">
            {product.oldPrice ? (
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                  {product.price.toLocaleString()} تومان
                </span>
                <span className="text-lg text-gray-400 dark:text-gray-500 line-through">
                  {product.oldPrice.toLocaleString()}
                </span>
                <span className="bg-red-500 text-white px-2 py-1 rounded-lg text-sm">
                  {product.discount}% تخفیف
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                {product.price.toLocaleString()} تومان
              </span>
            )}
          </div>

          {/* توضیحات کوتاه */}
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {product.description}
          </p>

          {/* موجودی */}
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {product.inStock ? 'موجود در انبار' : 'ناموجود'}
            </span>
          </div>

          {/* انتخاب تعداد - اصلاح شده برای دارک مود */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-gray-700 dark:text-gray-300">تعداد:</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 border border-gray-300 dark:border-gray-600 rounded-lg">
                <button
                  onClick={decreaseQuantity}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg text-gray-700 dark:text-gray-300"
                >
                  <MinusIcon className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium text-gray-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={increaseQuantity}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg text-gray-700 dark:text-gray-300"
                >
                  <PlusIcon className="h-4 w-4" />
                </button>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">حداکثر ۱۰ عدد</span>
            </div>
          </div>

          {/* دکمه‌های اقدام */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 flex items-center justify-center gap-2">
              <ShoppingCartIcon className="h-5 w-5" />
              افزودن به سبد خرید
            </button>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              {isLiked ? (
                <HeartSolidIcon className="h-6 w-6 text-red-500" />
              ) : (
                <HeartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
            <button className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
              <ShareIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
            </button>
          </div>

          {/* اطلاعات ارسال و ضمانت */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <TruckIcon className="h-8 w-8 text-amber-600" />
              <div>
                <p className="font-semibold text-sm text-gray-800 dark:text-white">ارسال رایگان</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">برای خرید بالای ۵۰۰ هزار تومان</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <ShieldCheckIcon className="h-8 w-8 text-amber-600" />
              <div>
                <p className="font-semibold text-sm text-gray-800 dark:text-white">ضمانت بازگشت</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">۷ روز ضمانت</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* تب‌ها */}
      <div className="mt-12">
        <div className="flex flex-wrap gap-4 border-b border-gray-200 dark:border-gray-700">
          {[
            { id: 'description', label: 'توضیحات' },
            { id: 'features', label: 'مشخصات' },
            { id: 'reviews', label: `نظرات (${product.reviews.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-4 transition-all ${
                activeTab === tab.id
                  ? 'border-b-2 border-amber-600 text-amber-600 dark:text-amber-400 font-semibold'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="py-6">
          {activeTab === 'description' && (
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {product.description}
            </p>
          )}

          {activeTab === 'features' && (
            <ul className="space-y-2">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <ArrowPathIcon className="h-4 w-4 text-amber-600" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {product.reviews.map(review => (
                <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex flex-wrap justify-between items-center mb-2">
                    <span className="font-semibold text-gray-800 dark:text-white">{review.user}</span>
                    <span className="text-sm text-gray-400 dark:text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 dark:text-gray-600'}`} />
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail








