'use client'

import { useState, useEffect, useRef } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

export default function Differentiators() {
  const differentiators = [
    {
      id: 'clarity',
      title: 'Clarity-first design',
      description:
        'Every dashboard is built for immediate comprehension. No training required, no explanations needed.',
      theme: 'theme-1',
    },
    {
      id: 'trust',
      title: 'Trust through transparency',
      description:
        'We show you exactly how metrics are calculated and where data comes from. No black boxes.',
      theme: 'theme-2',
    },
    {
      id: 'speed',
      title: 'Decision-ready insights',
      description:
        'Dashboards load in under 2 seconds. KPIs update in real-time. You get answers when you need them.',
      theme: 'theme-3',
    },
    {
      id: 'alignment',
      title: 'Strategic alignment',
      description:
        'Every metric ties directly to business objectives. We connect data to outcomes, not just reports.',
      theme: 'theme-4',
    },
    {
      id: 'partnership',
      title: 'Ongoing partnership',
      description:
        'We don\'t deliver and disappear. Continuous optimization ensures your BI evolves with your business.',
      theme: 'theme-5',
    },
  ]

  const [activeId, setActiveId] = useState(differentiators[0].id)
  const [isAnimating, setIsAnimating] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const activeItem = differentiators.find((item) => item.id === activeId)
  const { elementRef, getStyle } = useFadeIn({ delay: 150 })
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }
  }, [])

  const handleItemClick = (id: string) => {
    if (id === activeId) return
    
    if (!prefersReducedMotion) {
      setIsAnimating(true)
      // Change content mid-animation for crossfade
      setTimeout(() => {
        setActiveId(id)
      }, 200)
      // End animation state
      setTimeout(() => {
        setIsAnimating(false)
      }, 800)
    } else {
      setActiveId(id)
    }
  }

  const themeClasses = {
    'theme-1': {
      radial: 'radial-gradient(circle at 30% 20%, rgba(229, 57, 53, 0.15), transparent 60%)',
      linear: 'linear-gradient(to bottom right, rgba(253, 241, 231, 0.6), rgba(255, 255, 255, 0.9))',
    },
    'theme-2': {
      radial: 'radial-gradient(circle at 30% 20%, rgba(235, 101, 98, 0.12), transparent 60%)',
      linear: 'linear-gradient(to bottom right, rgba(253, 241, 231, 0.5), rgba(255, 255, 255, 0.9))',
    },
    'theme-3': {
      radial: 'radial-gradient(circle at 70% 20%, rgba(229, 57, 53, 0.1), transparent 60%)',
      linear: 'linear-gradient(to bottom left, rgba(255, 255, 255, 0.95), rgba(253, 241, 231, 0.5))',
    },
    'theme-4': {
      radial: 'radial-gradient(circle at 50% 30%, rgba(253, 241, 231, 0.4), transparent 70%)',
      linear: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.9), rgba(229, 57, 53, 0.08))',
    },
    'theme-5': {
      radial: 'radial-gradient(circle at 50% 20%, rgba(235, 101, 98, 0.1), transparent 60%)',
      linear: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.95), rgba(253, 241, 231, 0.4))',
    },
  }

  return (
    <section
      ref={elementRef}
      id="differentiators"
      className="section-padding bg-white"
    >
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div
            className="text-center max-w-3xl mx-auto mb-16"
            style={getStyle(0)}
          >
            <h2 className="heading-2 text-gray-900 mb-4">
              What sets us apart
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Left: Selector List - Full Height Stack */}
            <div className="flex flex-col space-y-3" style={getStyle(1)}>
              {differentiators.map((item) => {
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`w-full text-left p-5 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-soft-cream/50 border-l-4 border-primary-red shadow-sm'
                        : 'bg-gray-50/50 border-l-4 border-transparent hover:bg-gray-100/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex-shrink-0 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-primary-red' : 'bg-gray-400'
                        }`}
                      />
                      <h3
                        className={`text-base font-medium transition-all duration-300 ${
                          isActive ? 'text-gray-900 font-semibold' : 'text-gray-700'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right: Dynamic Detail Panel - Matches Left Column Height */}
            <div
              ref={panelRef}
              className="h-full rounded-2xl overflow-hidden relative"
            >
              {/* Layered Background with Morph Transition */}
              <div
                className="w-full h-full relative transition-all duration-700 ease-in-out"
                style={{
                  background: activeItem?.theme
                    ? `${themeClasses[activeItem.theme as keyof typeof themeClasses].radial}, ${themeClasses[activeItem.theme as keyof typeof themeClasses].linear}`
                    : `${themeClasses['theme-1'].radial}, ${themeClasses['theme-1'].linear}`,
                }}
              >
                {/* Highlight Sweep - One-time on change */}
                {isAnimating && !prefersReducedMotion && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(229, 57, 53, 0.08), transparent)',
                      animation: 'sweep-once 800ms ease-out',
                    }}
                  />
                )}

                {/* Content Container */}
                <div className="h-full flex items-center justify-center p-12 relative">
                  <div
                    className={`text-center max-w-md transition-all duration-500 relative ${
                      isAnimating && !prefersReducedMotion
                        ? 'opacity-0 scale-[0.98] blur-md'
                        : 'opacity-100 scale-100 blur-0'
                    }`}
                  >
                    {/* Accent Pulse/Ripple - Top Icon Area */}
                    {isAnimating && !prefersReducedMotion && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none">
                        <div
                          className="w-16 h-16 rounded-full bg-primary-red/20"
                          style={{
                            animation: 'pulse-once 600ms ease-out',
                          }}
                        />
                      </div>
                    )}

                    <div className="relative z-10">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 drop-shadow-sm">
                        {activeItem?.title}
                      </h3>
                      <p className="text-lg text-gray-800 leading-relaxed drop-shadow-sm">
                        {activeItem?.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
