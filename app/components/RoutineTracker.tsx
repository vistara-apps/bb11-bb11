
'use client'

import { useState } from 'react'

export function RoutineTracker() {
  const [activeTime, setActiveTime] = useState<'morning' | 'evening'>('morning')
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  const routines = {
    morning: [
      { id: 'cleanser', name: 'Gentle Cleanser', time: '2 min' },
      { id: 'toner', name: 'Hydrating Toner', time: '30 sec' },
      { id: 'serum', name: 'Vitamin C Serum', time: '1 min' },
      { id: 'moisturizer', name: 'Daily Moisturizer', time: '1 min' },
      { id: 'sunscreen', name: 'SPF 30+ Sunscreen', time: '1 min' },
    ],
    evening: [
      { id: 'cleanser', name: 'Double Cleanser', time: '3 min' },
      { id: 'exfoliant', name: 'BHA Exfoliant', time: '30 sec' },
      { id: 'treatment', name: 'Retinol Treatment', time: '1 min' },
      { id: 'eye-cream', name: 'Eye Cream', time: '30 sec' },
      { id: 'night-cream', name: 'Night Moisturizer', time: '1 min' },
    ]
  }

  const toggleStep = (stepId: string) => {
    setCompletedSteps(prev => 
      prev.includes(stepId) 
        ? prev.filter(id => id !== stepId)
        : [...prev, stepId]
    )
  }

  const currentRoutine = routines[activeTime]
  const completionRate = (completedSteps.length / currentRoutine.length) * 100

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Skincare Routine</h2>
        <p className="text-gray-600">Track your daily skincare routine</p>
      </div>

      {/* Time Selector */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-200">
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setActiveTime('morning')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              activeTime === 'morning'
                ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            🌅 Morning
          </button>
          <button
            onClick={() => setActiveTime('evening')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              activeTime === 'evening'
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            🌙 Evening
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-800">Progress</h3>
          <span className="text-primary-600 font-bold">{Math.round(completionRate)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {completedSteps.length} of {currentRoutine.length} steps completed
        </p>
      </div>

      {/* Routine Steps */}
      <div className="space-y-3">
        {currentRoutine.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id)
          return (
            <div 
              key={step.id}
              className={`bg-white rounded-xl p-4 shadow-lg border transition-all duration-200 ${
                isCompleted 
                  ? 'border-green-300 bg-green-50' 
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => toggleStep(step.id)}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 hover:border-primary-500'
                  }`}
                >
                  {isCompleted && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`font-semibold ${isCompleted ? 'text-green-700' : 'text-gray-800'}`}>
                      {index + 1}. {step.name}
                    </h4>
                    <span className="text-sm text-gray-500">{step.time}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Action Button */}
      {completionRate === 100 ? (
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-center text-white">
          <div className="text-4xl mb-2">🎉</div>
          <h3 className="text-lg font-bold mb-1">Routine Complete!</h3>
          <p className="text-green-100">Great job maintaining your skincare routine</p>
        </div>
      ) : (
        <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200">
          Set Reminder for Next Step
        </button>
      )}
    </div>
  )
}
