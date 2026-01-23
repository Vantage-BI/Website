'use client'

import { useState, useEffect, useRef } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import { useCalendly } from './CalendlyProvider'

interface Capability {
  id: string
  title: string
  description: string
  outcomes: string[]
  bestFor: string
  theme: string
}

export default function Capabilities() {
  const { openModal } = useCalendly()

  const capabilities: Capability[] = [
    {
      id: 'executive-dashboards',
      title: 'Executive Dashboards',
      description:
        'Power BI executive dashboards designed for leadership decision-making. Built with semantic layer architecture for clarity, speed, and trust—no training required.',
      outcomes: [
        'Power BI dashboards that load in under 2 seconds',
        'Real-time KPI updates without manual refresh',
        'Executive dashboards with visual hierarchy that guides decisions',
      ],
      bestFor: 'Leadership teams who need instant clarity on business performance.',
      theme: 'theme-1',
    },
    {
      id: 'kpi-governance',
      title: 'KPI & Metric Governance',
      description:
        'KPI governance and metric standardization across your organization. Define, align, and document KPIs to create a single source of truth that leadership trusts.',
      outcomes: [
        'KPI governance framework with clear metric definitions',
        'Aligned KPIs across departments and leadership teams',
        'BI strategy documentation that makes calculations transparent',
      ],
      bestFor: 'Organizations struggling with metric inconsistency and alignment.',
      theme: 'theme-2',
    },
    {
      id: 'powerbi-optimization',
      title: 'Power BI Performance Optimization',
      description:
        'Power BI performance optimization and audit services. Improve dashboard load times, optimize data refresh schedules, and enhance Power BI usability for leadership.',
      outcomes: [
        'Power BI performance optimization (often 50-70% faster load times)',
        'More reliable Power BI data refresh schedules',
        'Better Power BI user experience that drives adoption',
      ],
      bestFor: 'Teams with existing Power BI deployments that need optimization.',
      theme: 'theme-3',
    },
    {
      id: 'fabric-enablement',
      title: 'Microsoft Fabric Enablement',
      description:
        'Microsoft Fabric enablement and adoption strategy. We help you plan, deploy, and adopt Microsoft Fabric across your analytics stack with clear migration paths.',
      outcomes: [
        'Microsoft Fabric migration path from existing BI tools',
        'Microsoft Fabric architecture optimized for your use cases',
        'Microsoft Fabric team training and adoption strategies',
      ],
      bestFor: 'Organizations ready to modernize with Microsoft Fabric.',
      theme: 'theme-4',
    },
    {
      id: 'data-model-design',
      title: 'Semantic Layer Design',
      description:
        'Semantic layer design and data model architecture for trusted analytics. Build robust, scalable semantic layers that make complex data simple and decision-ready.',
      outcomes: [
        'Semantic layer architecture optimized for performance and clarity',
        'Data models with semantic layers that abstract complexity',
        'Reusable semantic layer components that accelerate BI development',
      ],
      bestFor: 'Teams building new analytics capabilities or modernizing existing ones.',
      theme: 'theme-5',
    },
    {
      id: 'analytics-rhythm',
      title: 'BI Strategy & Operating Rhythm',
      description:
        'BI strategy and analytics operating rhythm that connects data to action. Design reporting cycles and decision cadences that align with how leadership makes decisions.',
      outcomes: [
        'BI strategy with reporting cadences that match decision cycles',
        'Clear ownership and accountability for metrics',
        'Processes that embed analytics into daily operations',
      ],
      bestFor: 'Organizations looking to build data-driven decision-making culture.',
      theme: 'theme-6',
    },
  ]

  const [activeId, setActiveId] = useState(capabilities[0].id)
  const [isAnimating, setIsAnimating] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const activeCapability = capabilities.find((cap) => cap.id === activeId)
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 50 })
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }
  }, [])

  const handleCapabilityClick = (id: string) => {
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
      }, 500)
    } else {
      setActiveId(id)
    }
  }

  const themeClasses = {
    'theme-1': {
      radial: 'radial-gradient(circle at 20% 30%, rgba(229, 57, 53, 0.15), transparent 60%)',
      linear: 'linear-gradient(to bottom right, rgba(229, 57, 53, 0.2), rgba(235, 101, 98, 0.1), rgba(253, 241, 231, 0.4))',
    },
    'theme-2': {
      radial: 'radial-gradient(circle at 80% 30%, rgba(235, 101, 98, 0.12), transparent 60%)',
      linear: 'linear-gradient(to bottom left, rgba(235, 101, 98, 0.18), rgba(229, 57, 53, 0.12), rgba(253, 241, 231, 0.35))',
    },
    'theme-3': {
      radial: 'radial-gradient(circle at 50% 20%, rgba(229, 57, 53, 0.1), transparent 60%)',
      linear: 'linear-gradient(to bottom right, rgba(229, 57, 53, 0.15), rgba(253, 241, 231, 0.5), rgba(249, 214, 184, 0.3))',
    },
    'theme-4': {
      radial: 'radial-gradient(circle at 30% 70%, rgba(253, 241, 231, 0.4), transparent 70%)',
      linear: 'linear-gradient(to top right, rgba(253, 241, 231, 0.45), rgba(229, 57, 53, 0.1), rgba(235, 101, 98, 0.12))',
    },
    'theme-5': {
      radial: 'radial-gradient(circle at 70% 50%, rgba(229, 57, 53, 0.12), transparent 60%)',
      linear: 'linear-gradient(to bottom left, rgba(229, 57, 53, 0.18), rgba(235, 101, 98, 0.08), rgba(253, 241, 231, 0.4))',
    },
    'theme-6': {
      radial: 'radial-gradient(circle at 50% 50%, rgba(235, 101, 98, 0.1), transparent 60%)',
      linear: 'linear-gradient(to bottom, rgba(253, 241, 231, 0.4), rgba(229, 57, 53, 0.15), rgba(235, 101, 98, 0.1))',
    },
  }

  return (
    <section
      ref={elementRef}
      id="capabilities"
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Corner Radial Gradient Tints */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-soft-cream/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-light-peach/15 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header Block */}
          <div
            className="text-center max-w-4xl mx-auto mb-20 relative"
            style={getStyle(0)}
          >
            {/* Eyebrow Label */}
            <p className="section-label text-gray-500 mb-4">
              CAPABILITIES
            </p>

            {/* Title */}
            <h2 className="heading-2 text-gray-900 mb-6">
              Decision-Critical BI Services
            </h2>

            {/* Sub-positioning Statement */}
            <p className="body-large text-gray-600 max-w-3xl mx-auto mb-8">
              Power BI consulting + KPI governance for leadership teams who need trusted, decision-ready dashboards.
            </p>

            {/* Decorative Divider */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <div className="h-px w-12 bg-primary-red/20"></div>
              <div className="flex gap-1">
                <div className="w-1 h-1 rounded-full bg-primary-red/30"></div>
                <div className="w-1 h-1 rounded-full bg-primary-red/30"></div>
                <div className="w-1 h-1 rounded-full bg-primary-red/30"></div>
              </div>
              <div className="h-px w-12 bg-primary-red/20"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Left: Capability Tiles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={getStyle(1)}>
              {capabilities.map((capability) => {
                const isActive = capability.id === activeId
                return (
                  <button
                    key={capability.id}
                    onClick={() => handleCapabilityClick(capability.id)}
                    className={`text-left p-5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-soft-cream/50 border-2 border-primary-red shadow-md'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100/70 hover:border-gray-200'
                    }`}
                  >
                    <h3
                      className={`text-base font-medium transition-all duration-300 ${
                        isActive ? 'text-gray-900 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {capability.title}
                    </h3>
                  </button>
                )
              })}
            </div>

            {/* Right: Dynamic Detail Panel */}
            <div
              ref={panelRef}
              className="h-full min-h-[500px] rounded-2xl overflow-hidden relative"
            >
              {/* Layered Background with Morph Transition */}
              <div
                className="w-full h-full relative transition-all duration-700 ease-in-out"
                style={{
                  background: activeCapability?.theme
                    ? `${themeClasses[activeCapability.theme as keyof typeof themeClasses].radial}, ${themeClasses[activeCapability.theme as keyof typeof themeClasses].linear}`
                    : `${themeClasses['theme-1'].radial}, ${themeClasses['theme-1'].linear}`,
                }}
              >
                {/* Content Container */}
                <div className="h-full flex flex-col justify-center p-8 md:p-12 relative">
                  <div
                    className={`transition-all duration-500 relative ${
                      isAnimating && !prefersReducedMotion
                        ? 'opacity-0 translate-y-[6px] scale-[0.99]'
                        : 'opacity-100 translate-y-0 scale-100'
                    }`}
                  >
                    {/* Title */}
                    <h3 className="heading-3 text-gray-900 mb-4 drop-shadow-sm">
                      {activeCapability?.title}
                    </h3>

                    {/* Description */}
                    <p className="body-base text-gray-800 mb-8 drop-shadow-sm">
                      {activeCapability?.description}
                    </p>

                    {/* Outcomes */}
                    <div className="mb-8">
                      <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                        What you get
                      </h4>
                      <ul className="space-y-3">
                        {activeCapability?.outcomes.map((outcome, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-gray-800"
                          >
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-red mt-2"></span>
                            <span className="body-base">{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Best For */}
                    <div className="mb-8 pb-8 border-b border-gray-200/50">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold text-gray-700">Best for:</span>{' '}
                        {activeCapability?.bestFor}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={openModal}
                      className="btn-primary w-full md:w-auto min-w-[200px] shadow-md hover:shadow-lg transition-shadow duration-200"
                    >
                      Book a clarity audit
                    </button>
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
