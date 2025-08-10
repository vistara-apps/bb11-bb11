
'use client'

import type { ReactNode } from 'react'

interface HeaderProps {
  saveFrameButton: ReactNode
  onViewProfile: () => void
  onOpenUrl: () => void
}

export function Header({ saveFrameButton, onViewProfile, onOpenUrl }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-200">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SS</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              SkinSmart
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {saveFrameButton}
            <button
              onClick={onViewProfile}
              className="text-sm font-semibold text-gray-600 hover:text-primary-600 transition-colors"
            >
              PROFILE
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
