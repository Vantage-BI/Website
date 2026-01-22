'use client'

import Image from 'next/image'
import { useFadeIn } from '../hooks/useFadeIn'

export default function About() {
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 120 })

  return (
    <section
      ref={elementRef}
      id="about"
      className="section-padding bg-soft-cream/20"
    >
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          {/* Subtle Editorial Label */}
          <div className="mb-10 lg:mb-12" style={getStyle(0)}>
            <p className="text-xs md:text-sm text-gray-500 uppercase tracking-wider text-center lg:text-left">
              The thinking behind Vantage
            </p>
          </div>
          
          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
            {/* Left: Circular Image (40% - 2 columns) */}
            <div className="lg:col-span-2 flex justify-center lg:justify-start" style={getStyle(1)}>
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary-red/20 shadow-xl">
                <Image
                  src="/about.png"
                  alt="Abhishek Bandyopadhyay, Founder of Vantage"
                  fill
                  className="object-cover"
                  quality={90}
                  sizes="(max-width: 1024px) 320px, 320px"
                />
              </div>
            </div>

            {/* Right: Premium Content Card (60% - 3 columns) */}
            <div className="lg:col-span-3" style={getStyle(2)}>
              <div className="bg-gradient-to-br from-soft-cream/60 via-light-peach/20 to-white rounded-xl border border-primary-red/10 shadow-md p-6 md:p-8 space-y-6">
                {/* Zone 1: Identity & Positioning */}
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900">
                    Abhishek Bandyopadhyay
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 font-medium">
                    Founder, Vantage
                  </p>
                  <div className="w-12 h-0.5 bg-primary-red/40 rounded-full"></div>
                  <p className="text-base md:text-lg text-gray-700 leading-snug">
                    Closing the gap between data and decision.
                  </p>
                </div>

                {/* Zone 2: Philosophy & Approach */}
                <div className="space-y-4 text-gray-700">
                  <p className="body-base leading-relaxed">
                    BI fails not for lack of dashboards, but because leadership lacks clarity at the moment it matters most. The real challenge isn't the tools — it's the attention gap between dashboards and decisions.
                  </p>
                  
                  <p className="body-base leading-relaxed">
                    I partner with leadership teams to turn scattered metrics into trusted insights, design dashboards that reduce cognitive load, and embed analytics into real business decisions. The focus: clarity, consistency, and actionable insights — helping organizations stop reconciling numbers and start making confident decisions.
                  </p>
                </div>

                {/* Zone 3: Application & Direction */}
                <div className="space-y-4 text-gray-700">
                  <p className="body-base leading-relaxed">
                    At Vantage, we apply this philosophy to deliver decision-ready BI solutions that empower leadership teams with clarity and confidence.
                  </p>
                </div>

                {/* CTA Button */}
                <div className="pt-2 flex justify-end">
                  <a
                    href="https://www.linkedin.com/in/abhishek2602/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-red text-white font-medium rounded-lg hover:bg-dark-red transition-colors duration-200 text-sm md:text-base"
                    style={getStyle(3)}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
