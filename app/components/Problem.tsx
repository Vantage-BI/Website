'use client'

import { useEffect, useState, useRef } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

export default function Problem() {
  const causes = [
    'Leadership doesn\'t trust the numbers',
    'KPIs are unclear or inconsistent',
    'Dashboards need constant explanation',
    'Decisions still happen outside the data',
  ]

  const outcomes = [
    {
      title: 'Slow decisions',
      description: 'Leadership waits for explanations instead of acting on insights',
    },
    {
      title: 'Misalignment',
      description: 'Teams work from different data, leading to conflicting priorities',
    },
    {
      title: 'Low adoption',
      description: 'Dashboards go unused because they don\'t answer real questions',
    },
  ]

  const { elementRef, getStyle } = useFadeIn({ delay: 150, stagger: 100 })
  const [heading1Visible, setHeading1Visible] = useState(false)
  const [heading2Visible, setHeading2Visible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const heading1Ref = useRef<HTMLHeadingElement>(null)
  const heading2Ref = useRef<HTMLHeadingElement>(null)
  const animationTriggered = useRef(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animationTriggered.current) {
            animationTriggered.current = true
            
            if (prefersReducedMotion) {
              setHeading1Visible(true)
              setHeading2Visible(true)
            } else {
              // First heading appears immediately
              setHeading1Visible(true)
              
              // Second heading appears after 120ms delay
              setTimeout(() => {
                setHeading2Visible(true)
              }, 120)
            }
          }
        })
      },
      { threshold: 0.2 }
    )

    if (heading1Ref.current) {
      observer.observe(heading1Ref.current)
    }

    return () => {
      if (heading1Ref.current) {
        observer.unobserve(heading1Ref.current)
      }
    }
  }, [prefersReducedMotion])

  return (
    <section
      ref={elementRef}
      className="section-padding bg-gradient-to-br from-white via-soft-cream/30 to-white relative"
    >
      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 relative">
            {/* Vertical Divider - Desktop Only */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-300/30 -translate-x-1/2" />

            {/* Left: Causes - Flat Cards */}
            <div style={getStyle(0)}>
              <h3
                ref={heading1Ref}
                className={`text-xl md:text-2xl font-bold text-gray-900 mb-12 text-center transition-all duration-500 ${
                  heading1Visible || prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2.5'
                }`}
              >
                What leadership teams struggle with
              </h3>
              <div className="space-y-5">
                {causes.map((cause, index) => (
                  <div
                    key={index}
                    className="w-full p-7 rounded-xl bg-white/60 border border-gray-200/50"
                    style={getStyle(1 + index)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-gray-400 mt-2" />
                      <p className="text-lg text-gray-700 leading-relaxed flex-1">
                        {cause}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Outcomes - Elevated Cards */}
            <div style={getStyle(5)}>
              <h3
                ref={heading2Ref}
                className={`text-xl md:text-2xl font-bold text-gray-900 mb-12 text-center transition-all duration-500 ${
                  heading2Visible || prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2.5'
                }`}
              >
                The business impact
              </h3>
              <div className="space-y-6">
                {outcomes.map((outcome, index) => (
                  <div
                    key={index}
                    className="w-full p-10 rounded-2xl bg-white shadow-xl border-l-4 border-primary-red"
                    style={getStyle(6 + index)}
                  >
                    <h4 className="text-2xl font-semibold text-gray-900 mb-4">
                      {outcome.title}
                    </h4>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {outcome.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bridging Sentence */}
          <div
            className="max-w-2xl mx-auto mt-16 text-center"
            style={getStyle(9)}
          >
            <p className="text-base md:text-lg text-gray-600 italic leading-relaxed">
              Together, these issues compound into systemic business impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
