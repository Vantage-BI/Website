'use client'

import { useState, useEffect, useRef } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

interface Industry {
  id: string
  title: string
  painLine: string
  decisionMoments: string[]
  deliverable: string
  theme: string
}

export default function Industries() {
  const industries: Industry[] = [
    {
      id: 'banking-finance',
      title: 'Banking & Finance',
      painLine: 'Regulatory pressure and margin compression demand real-time visibility into risk, profitability, and capital allocation.',
      decisionMoments: [
        'Portfolio risk assessment and capital allocation',
        'Product profitability and pricing decisions',
        'Regulatory compliance and reporting cycles',
        'Customer lifetime value and retention strategies',
      ],
      deliverable: 'Executive risk-adjusted profitability dashboard with real-time capital metrics.',
      theme: 'theme-1',
    },
    {
      id: 'retail-ecommerce',
      title: 'Retail & E-commerce',
      painLine: 'Rapid inventory turnover and seasonal demand require instant clarity on margin, stock levels, and customer behavior.',
      decisionMoments: [
        'Inventory optimization and stock allocation',
        'Pricing and margin management across channels',
        'Customer acquisition cost and lifetime value',
        'Seasonal planning and demand forecasting',
      ],
      deliverable: 'Executive margin bridge dashboard with inventory velocity and channel performance.',
      theme: 'theme-2',
    },
    {
      id: 'manufacturing',
      title: 'Manufacturing',
      painLine: 'Production efficiency and supply chain disruptions require clear visibility into costs, throughput, and operational performance.',
      decisionMoments: [
        'Production efficiency and capacity planning',
        'Cost variance and margin analysis',
        'Supply chain risk and inventory optimization',
        'Quality metrics and operational excellence',
      ],
      deliverable: 'Executive operational performance dashboard with cost variance and throughput metrics.',
      theme: 'theme-3',
    },
    {
      id: 'logistics',
      title: 'Logistics',
      painLine: 'Route optimization and cost management depend on real-time visibility into delivery performance, fuel costs, and capacity utilization.',
      decisionMoments: [
        'Route optimization and delivery performance',
        'Fuel cost management and efficiency metrics',
        'Capacity utilization and fleet allocation',
        'Customer service levels and on-time delivery',
      ],
      deliverable: 'Executive logistics performance dashboard with route efficiency and cost per mile metrics.',
      theme: 'theme-4',
    },
    {
      id: 'telecom',
      title: 'Telecom',
      painLine: 'Network performance and customer churn require immediate insights into service quality, revenue per user, and infrastructure utilization.',
      decisionMoments: [
        'Network performance and capacity planning',
        'Customer churn and retention strategies',
        'Revenue per user and service profitability',
        'Infrastructure investment and ROI decisions',
      ],
      deliverable: 'Executive network performance dashboard with ARPU and churn risk indicators.',
      theme: 'theme-5',
    },
    {
      id: 'professional-services',
      title: 'Professional Services',
      painLine: 'Project profitability and resource allocation depend on real-time visibility into utilization, margins, and client performance.',
      decisionMoments: [
        'Project profitability and margin analysis',
        'Resource utilization and capacity planning',
        'Client performance and relationship health',
        'Pipeline and revenue forecasting',
      ],
      deliverable: 'Executive project profitability dashboard with utilization and margin by client.',
      theme: 'theme-6',
    },
  ]

  const [activeId, setActiveId] = useState<string | null>(industries[0].id)
  const [openItems, setOpenItems] = useState<Set<string>>(new Set([industries[0].id]))
  const [isAnimating, setIsAnimating] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const activeIndustry = industries.find((ind) => ind.id === activeId)
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 50 })
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }
  }, [])

  const handleIndustryClick = (id: string) => {
    if (id === activeId) {
      // Toggle accordion
      const newOpenItems = new Set(openItems)
      if (newOpenItems.has(id)) {
        newOpenItems.delete(id)
      } else {
        newOpenItems.add(id)
      }
      setOpenItems(newOpenItems)
      return
    }

    // Open the clicked item and close others (optional: keep multiple open)
    const newOpenItems = new Set(openItems)
    newOpenItems.add(id)
    setOpenItems(newOpenItems)

    if (!prefersReducedMotion) {
      setIsAnimating(true)
      setTimeout(() => {
        setActiveId(id)
      }, 150)
      setTimeout(() => {
        setIsAnimating(false)
      }, 400)
    } else {
      setActiveId(id)
    }
  }

  const themeClasses = {
    'theme-1': {
      gradient: 'from-primary-red/8 via-soft-cream/30 to-white',
    },
    'theme-2': {
      gradient: 'from-secondary-red/8 via-soft-cream/25 to-white',
    },
    'theme-3': {
      gradient: 'from-primary-red/6 via-soft-cream/35 to-white',
    },
    'theme-4': {
      gradient: 'from-secondary-red/6 via-soft-cream/30 to-white',
    },
    'theme-5': {
      gradient: 'from-primary-red/7 via-soft-cream/28 to-white',
    },
    'theme-6': {
      gradient: 'from-secondary-red/7 via-soft-cream/32 to-white',
    },
  }

  return (
    <section
      ref={elementRef}
      id="industries"
      className="section-padding bg-gray-50"
    >
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          <div
            className="text-center max-w-3xl mx-auto mb-16"
            style={getStyle(0)}
          >
            <h2 className="heading-2 text-gray-900 mb-4">Industries</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left: Accordion Selector */}
            <div className="space-y-2" style={getStyle(1)}>
              {industries.map((industry) => {
                const isActive = industry.id === activeId
                const isOpen = openItems.has(industry.id)
                return (
                  <button
                    key={industry.id}
                    onClick={() => handleIndustryClick(industry.id)}
                    className={`w-full text-left transition-all duration-300 ${
                      isActive
                        ? 'bg-white border-l-4 border-primary-red shadow-sm'
                        : 'bg-white/70 border-l-4 border-transparent hover:bg-white hover:border-gray-200'
                    } rounded-r-lg`}
                  >
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <h3
                          className={`text-base font-medium transition-all duration-300 ${
                            isActive ? 'text-gray-900 font-semibold' : 'text-gray-700'
                          }`}
                        >
                          {industry.title}
                        </h3>
                        <svg
                          className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                      {/* Accordion content */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen && !prefersReducedMotion
                            ? 'max-h-96 opacity-100 mt-3'
                            : isOpen && prefersReducedMotion
                            ? 'max-h-96 opacity-100 mt-3'
                            : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {industry.painLine}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right: Detail Card */}
            <div
              ref={panelRef}
              className="sticky top-8"
            >
              <div
                className={`rounded-2xl p-8 md:p-10 bg-gradient-to-br transition-all duration-500 ${
                  activeIndustry?.theme
                    ? themeClasses[activeIndustry.theme as keyof typeof themeClasses].gradient
                    : themeClasses['theme-1'].gradient
                } border border-gray-200/50 shadow-sm ${
                  isAnimating && !prefersReducedMotion
                    ? 'opacity-0 translate-y-2 scale-[0.99]'
                    : 'opacity-100 translate-y-0 scale-100'
                }`}
              >
                {activeIndustry && (
                  <div className="space-y-6">
                    {/* Pain Line */}
                    <div>
                      <p className="text-base md:text-lg text-gray-800 leading-relaxed">
                        {activeIndustry.painLine}
                      </p>
                    </div>

                    {/* Decision Moments */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                        Decision moments we support
                      </h4>
                      <ul className="space-y-3">
                        {activeIndustry.decisionMoments.map((moment, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-gray-800"
                          >
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-red/60 mt-2"></span>
                            <span className="text-base leading-relaxed">{moment}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverable */}
                    <div className="pt-4 border-t border-gray-200/50">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Example deliverable:</span>{' '}
                        {activeIndustry.deliverable}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Note */}
          <div
            className="text-center mt-12"
            style={getStyle(industries.length + 2)}
          >
            <p className="text-sm text-gray-600 italic">
              Don't see your industry? The decision patterns are often the same — let's talk.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
