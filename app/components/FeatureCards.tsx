
'use client'

interface FeatureCardsProps {
  onTabChange: (tab: string) => void
}

export function FeatureCards({ onTabChange }: FeatureCardsProps) {
  const features = [
    {
      id: 'analysis',
      title: 'AI Skin Analysis',
      description: 'Get personalized product recommendations based on your unique skin type',
      icon: '🔬',
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 'routine',
      title: 'Routine Tracker',
      description: 'Build and track your daily skincare routine for optimal results',
      icon: '📅',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'trends',
      title: 'Beauty Trends',
      description: 'Discover the latest skincare trends and popular products',
      icon: '✨',
      color: 'from-blue-500 to-purple-500',
    },
    {
      id: 'community',
      title: 'Skincare Community',
      description: 'Connect with others and share your skincare journey',
      icon: '👥',
      color: 'from-green-500 to-blue-500',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Your Skincare Journey Starts Here
        </h2>
        <p className="text-gray-600">
          Discover personalized skincare with AI-powered recommendations
        </p>
      </div>

      <div className="grid gap-4">
        {features.map((feature) => (
          <button
            key={feature.id}
            onClick={() => onTabChange(feature.id)}
            className="feature-card w-full p-6 bg-white rounded-2xl shadow-lg border border-gray-200 hover:border-primary-300 text-left"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-2xl`}>
                {feature.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl p-6 border border-primary-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Premium Features
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          Unlock advanced AI analysis, custom routines, and exclusive community features
        </p>
        <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-3 px-4 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200">
          Upgrade to Premium
        </button>
      </div>
    </div>
  )
}
