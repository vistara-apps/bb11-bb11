
'use client'

import { useState } from 'react'

export function TrendingProducts() {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All', icon: '✨' },
    { id: 'cleansers', name: 'Cleansers', icon: '🧼' },
    { id: 'serums', name: 'Serums', icon: '💧' },
    { id: 'moisturizers', name: 'Moisturizers', icon: '🌿' },
    { id: 'treatments', name: 'Treatments', icon: '⚡' }
  ]

  const products = [
    {
      id: 1,
      name: 'Hydrating Hyaluronic Serum',
      brand: 'SkinLab Pro',
      price: '$24.99',
      rating: 4.8,
      reviews: 1247,
      trend: '+15%',
      category: 'serums',
      benefits: ['Hydration', 'Plumping'],
      image: '🧴'
    },
    {
      id: 2,
      name: 'Gentle Foam Cleanser',
      brand: 'PureGlow',
      price: '$18.50',
      rating: 4.6,
      reviews: 892,
      trend: '+23%',
      category: 'cleansers',
      benefits: ['Gentle', 'Deep Clean'],
      image: '🫧'
    },
    {
      id: 3,
      name: 'Vitamin C Brightening Serum',
      brand: 'RadiantSkin',
      price: '$32.00',
      rating: 4.9,
      reviews: 2156,
      trend: '+8%',
      category: 'serums',
      benefits: ['Brightening', 'Anti-aging'],
      image: '🍊'
    },
    {
      id: 4,
      name: 'Night Repair Moisturizer',
      brand: 'DermaLux',
      price: '$45.99',
      rating: 4.7,
      reviews: 634,
      trend: '+31%',
      category: 'moisturizers',
      benefits: ['Repair', 'Overnight'],
      image: '🌙'
    }
  ]

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Trending Products</h2>
        <p className="text-gray-600">Discover what's popular in skincare right now</p>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-200">
        <div className="flex space-x-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-600 mb-1">23%</div>
          <div className="text-xs text-green-700 font-medium">Growth This Week</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-1">4.8★</div>
          <div className="text-xs text-blue-700 font-medium">Avg Rating</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-1">1.2K</div>
          <div className="text-xs text-purple-700 font-medium">New Reviews</div>
        </div>
      </div>

      {/* Products */}
      <div className="space-y-4">
        {filteredProducts.map((product, index) => (
          <div key={product.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-start space-x-4">
              {/* Product Image */}
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center text-2xl">
                {product.image}
              </div>

              {/* Product Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">{product.price}</p>
                    <div className="flex items-center space-x-1 text-green-600 text-sm font-medium">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L10 4.414 6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{product.trend}</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>

                {/* Benefits */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.benefits.map((benefit, benefitIndex) => (
                    <span 
                      key={benefitIndex}
                      className="bg-primary-100 text-primary-700 px-2 py-1 rounded-lg text-xs font-medium"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-2 px-4 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 text-sm">
                    Add to Routine
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors text-sm font-medium">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More */}
      <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-200">
        View More Trending Products
      </button>
    </div>
  )
}
