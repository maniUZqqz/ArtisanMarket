import { HeartIcon, ShoppingCartIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false)

  // جلوگیری از کلیک روی لینک وقتی دکمه قلب زده میشه
  const handleLikeClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  // جلوگیری از کلیک روی لینک وقتی دکمه سبد خرید زده میشه
  const handleCartClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('Add to cart:', product.id)
  }

  return (
    <Link to={`/product/${product.id}`} className="block group">
      <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        {/* تصویر محصول */}
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image || 'https://placehold.co/400x400/amber-200/white?text=🏺'}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* نشان تخفیف */}
          {product.discount && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {product.discount}% تخفیف
            </span>
          )}
          
          {/* دکمه علاقه‌مندی */}
          <button
            onClick={handleLikeClick}
            className="absolute top-2 left-2 p-2 bg-white/80 dark:bg-gray-800/80 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
          >
            {isLiked ? (
              <HeartSolidIcon className="h-5 w-5 text-red-500" />
            ) : (
              <HeartIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* اطلاعات محصول */}
        <div className="p-4">
          {/* دسته‌بندی */}
          <p className="text-xs text-amber-600 dark:text-amber-400 mb-1">
            {product.category}
          </p>
          
          {/* عنوان */}
          <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2 h-12">
            {product.title}
          </h3>
          
          {/* قیمت */}
          <div className="flex items-center justify-between mt-3">
            <div>
              {product.oldPrice ? (
                <>
                  <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                    {product.price.toLocaleString()} تومان
                  </span>
                  <span className="text-xs text-gray-400 line-through mr-2">
                    {product.oldPrice.toLocaleString()}
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-amber-600 dark:text-amber-400">
                  {product.price.toLocaleString()} تومان
                </span>
              )}
            </div>
            
            {/* دکمه سبد خرید */}
            <button 
              onClick={handleCartClick}
              className="p-2 rounded-full bg-amber-100 dark:bg-gray-700 text-amber-600 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-110"
            >
              <ShoppingCartIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProductCard