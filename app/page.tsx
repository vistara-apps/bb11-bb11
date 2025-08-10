
'use client'

import { useEffect, useState, useCallback, useMemo } from 'react'
import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  useNotification,
  useViewProfile,
  usePrimaryButton,
} from '@coinbase/onchainkit/minikit'
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet'
import {
  Name,
  Identity,
  Address,
  Avatar,
} from '@coinbase/onchainkit/identity'
import { Header } from './components/Header'
import { FeatureCards } from './components/FeatureCards'
import { SkinAnalysis } from './components/SkinAnalysis'
import { RoutineTracker } from './components/RoutineTracker'
import { CommunityFeed } from './components/CommunityFeed'
import { TrendingProducts } from './components/TrendingProducts'

export default function Home() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [frameAdded, setFrameAdded] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [skinAnalysisStarted, setSkinAnalysisStarted] = useState(false)
  
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()
  const sendNotification = useNotification()
  const viewProfile = useViewProfile()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame()
    setFrameAdded(Boolean(frameAdded))
    if (frameAdded) {
      await sendNotification({
        title: 'Welcome to SkinSmart! ✨',
        body: 'Start your personalized skincare journey today'
      })
    }
  }, [addFrame, sendNotification])

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
        >
          SAVE APP
        </button>
      )
    }
    return null
  }, [context, handleAddFrame])

  usePrimaryButton(
    { text: skinAnalysisStarted ? 'ANALYZING...' : 'START SKIN ANALYSIS' },
    () => {
      if (!skinAnalysisStarted) {
        setSkinAnalysisStarted(true)
        setActiveTab('analysis')
      }
    }
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'analysis':
        return <SkinAnalysis isActive={skinAnalysisStarted} />
      case 'routine':
        return <RoutineTracker />
      case 'community':
        return <CommunityFeed />
      case 'trends':
        return <TrendingProducts />
      default:
        return <FeatureCards onTabChange={setActiveTab} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <Header 
        saveFrameButton={saveFrameButton}
        onViewProfile={() => viewProfile()}
        onOpenUrl={() => openUrl('https://skinsmart.app')}
      />
      
      <main className="container mx-auto px-4 pt-20 pb-24">
        <div className="max-w-md mx-auto">
          {/* Navigation */}
          {activeTab !== 'home' && (
            <div className="mb-6">
              <button
                onClick={() => setActiveTab('home')}
                className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </button>
            </div>
          )}

          {/* Wallet Connection */}
          <div className="mb-8 flex justify-center">
            <Wallet className="z-10">
              <ConnectWallet>
                <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-lg border border-primary-200">
                  <svg className="w-5 h-5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                  </svg>
                  <Name className="text-gray-700 font-medium" />
                </div>
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2 bg-white rounded-lg shadow-lg border border-primary-200" hasCopyAddressOnClick>
                  <Avatar />
                  <Name className="text-gray-800 font-semibold" />
                  <Address className="text-gray-600" />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>

          {/* Content */}
          {renderContent()}
        </div>
      </main>
    </div>
  )
}
