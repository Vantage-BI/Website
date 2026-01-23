'use client'

import { useState, useEffect, useRef } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

interface TechCategory {
  id: string
  title: string
  description: string
  bullets: string[]
  badges: string[]
}

export default function Technology() {
  const categories: TechCategory[] = [
    {
      id: 'microsoft',
      title: 'Microsoft Ecosystem',
      description:
        'We optimize Power BI, Fabric, and Azure to deliver decision-ready analytics with enterprise governance and performance.',
      bullets: [
        'Semantic governance and metric standardization',
        'Performance tuning and query optimization',
        'Workspace and access design for leadership',
      ],
      badges: ['Power BI', 'Fabric', 'Azure', 'Purview'],
    },
    {
      id: 'warehouses',
      title: 'Warehouses',
      description:
        'We design scalable data models and query patterns that ensure consistent metrics across your warehouse infrastructure.',
      bullets: [
        'Metric consistency across warehouse sources',
        'Query-safe models and performance patterns',
        'Scalable architecture for growing data volumes',
      ],
      badges: ['Snowflake', 'BigQuery', 'Databricks', 'Redshift'],
    },
    {
      id: 'data-ops',
      title: 'Data Ops & Modeling',
      description:
        'We establish testing, versioning, and CI/CD practices that make your data pipeline reliable and maintainable.',
      bullets: [
        'Testing and versioning for data models',
        'CI/CD pipelines for analytics',
        'Repeatable standards and documentation',
      ],
      badges: ['dbt', 'Airflow', 'Fivetran', 'Git'],
    },
  ]

  const [activeId, setActiveId] = useState(categories[0].id)
  const [isAnimating, setIsAnimating] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const activeCategory = categories.find((cat) => cat.id === activeId)
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 50 })
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }
  }, [])

  const handleChipClick = (id: string) => {
    if (id === activeId) return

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

  return (
    <section
      ref={elementRef}
      id="technology"
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Corner Radial Tints */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-soft-cream/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-light-peach/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div
            className="text-center max-w-3xl mx-auto mb-12"
            style={getStyle(0)}
          >
            <h2 className="heading-2 text-gray-900 mb-4">Technology</h2>
            <p className="text-base md:text-lg text-gray-600">
              We meet you where your data lives — and make the decision layer
              reliable.
            </p>
          </div>

          {/* Filter Chips */}
          <div
            className="flex flex-wrap justify-center gap-4 mb-12"
            style={getStyle(1)}
          >
            {categories.map((category) => {
              const isActive = category.id === activeId
              return (
                <button
                  key={category.id}
                  onClick={() => handleChipClick(category.id)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-red/10 via-secondary-red/8 to-soft-cream/30 border-2 border-primary-red/30 shadow-sm'
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100 hover:border-gray-200'
                  }`}
                >
                  <span
                    className={
                      isActive ? 'text-gray-900 font-semibold' : 'text-gray-700'
                    }
                  >
                    {category.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Detail Panel & Badges */}
          <div className="max-w-4xl mx-auto">
            {/* Detail Panel */}
            <div
              ref={panelRef}
              className={`bg-white rounded-2xl p-8 md:p-10 border border-gray-200/50 shadow-sm mb-8 transition-all duration-400 ${
                isAnimating && !prefersReducedMotion
                  ? 'opacity-0 translate-y-[6px]'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              {activeCategory && (
                <div className="space-y-6">
                  {/* Title */}
                  <h3 className="heading-3 text-gray-900">
                    {activeCategory.title}
                  </h3>

                  {/* Description (2 lines) */}
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    {activeCategory.description}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-3">
                    {activeCategory.bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-800"
                      >
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-red/60 mt-2"></span>
                        <span className="text-base leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Badge Row */}
            <div
              className={`flex flex-wrap justify-center gap-3 transition-all duration-400 ${
                isAnimating && !prefersReducedMotion
                  ? 'opacity-0 translate-y-[6px]'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              {activeCategory?.badges.map((badge, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-50 rounded-full text-sm font-medium text-gray-700 border-b-2 border-transparent hover:border-primary-red transition-all duration-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
