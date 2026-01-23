'use client'

import { useFadeIn } from '../hooks/useFadeIn'

export default function TrustStrip() {
  const useCases = [
    'Finance',
    'Operations',
    'Sales',
    'Leadership Reviews',
    'Board Packs',
  ]

  const platforms = [
    'Power BI',
    'Microsoft Fabric',
    'Azure',
    'SQL',
    'dbt',
    'Snowflake',
  ]

  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 20 })

  return (
    <section
      ref={elementRef}
      className="py-8 md:py-10 bg-gradient-to-b from-soft-cream via-soft-cream/95 to-soft-cream/90 border-y border-soft-cream/50"
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8">
          {/* Left: Label */}
          <div
            className="flex-shrink-0"
            style={getStyle(0)}
          >
            <p className="text-xs md:text-sm text-gray-600 uppercase tracking-wider font-medium">
              Built for decision teams
            </p>
          </div>

          {/* Right: Badges */}
          <div
            className="flex-1 flex flex-col gap-3"
            style={getStyle(1)}
          >
            {/* Use Cases Row */}
            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {useCases.map((item, index) => (
                <span
                  key={item}
                  className="px-3 py-1.5 md:px-4 md:py-2 bg-white rounded-full border border-gray-200 text-xs md:text-sm text-gray-700 font-medium hover:border-primary-red transition-colors duration-200"
                  style={getStyle(index + 2)}
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Platforms Row */}
            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {platforms.map((item, index) => (
                <span
                  key={item}
                  className="px-3 py-1.5 md:px-4 md:py-2 bg-white rounded-full border border-gray-200 text-xs md:text-sm text-gray-700 font-medium hover:border-primary-red transition-colors duration-200"
                  style={getStyle(index + useCases.length + 2)}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
