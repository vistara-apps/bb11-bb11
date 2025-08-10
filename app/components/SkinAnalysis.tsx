
'use client'

import { useState, useEffect } from 'react'

interface SkinAnalysisProps {
  isActive: boolean
}

export function SkinAnalysis({ isActive }: SkinAnalysisProps) {
  const [analysisStep, setAnalysisStep] = useState(0)
  const [results, setResults] = useState<any>(null)

  const steps = [
    'Preparing camera...',
    'Analyzing skin tone...',
    'Detecting skin type...',
    'Identifying concerns...',
    'Generating recommendations...'
  ]

  useEffect(() => {
    if (isActive && analysisStep < steps.length) {
      const timer = setTimeout(() => {
        setAnalysisStep(prev => prev + 1)
      }, 2000)
      return () => clearTimeout(timer)
    } else if (analysisStep >= steps.length && !results) {
      // Simulate analysis results
      setResults({
        skinType: 'Combination',
        concerns: ['Dryness', 'Uneven texture'],
        recommendations: [
          'Hyaluronic Acid Serum',
          'Gentle Exfoliating Cleanser',
          'Moisturizing Night Cream'
        ]
      })
    }
  }, [isActive, analysisStep, results, steps.length])

  if (!isActive) {
    return (
      <div className="text-center space-y-6">
        <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
          <svg className="w-16 h-16 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">AI Skin Analysis</h2>
          <p className="text-gray-600">
            Take a selfie to get personalized skincare recommendations
          </p>
        </div>
        <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200">
          Start Analysis
        </button>
      </div>
    )
  }

  if (analysisStep < steps.length) {
    return (
      <div className="text-center space-y-6">
        <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center relative">
          <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
          <svg className="w-16 h-16 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Analyzing Your Skin</h2>
          <p className="text-gray-600">{steps[analysisStep]}</p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((analysisStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>
    )
  }

  if (results) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Analysis Complete!</h2>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Skin Profile</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Skin Type</p>
              <p className="text-lg font-semibold text-primary-600">{results.skinType}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 mb-2">Main Concerns</p>
              <div className="flex flex-wrap gap-2">
                {results.concerns.map((concern: string, index: number) => (
                  <span 
                    key={index}
                    className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {concern}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommended Products</h3>
          
          <div className="space-y-3">
            {results.recommendations.map((product: string, index: number) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{product}</p>
                  <p className="text-sm text-gray-600">Perfect for your skin type</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200">
          Save to My Routine
        </button>
      </div>
    )
  }

  return null
}
