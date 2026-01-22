'use client'

import { useEffect, useState, useRef } from 'react'
import { useCalendly } from './CalendlyProvider'
import BackgroundCarousel from './BackgroundCarousel'

export default function Hero() {
  const { openModal, isOpen } = useCalendly()
  const heroImages = ['/hero1.png', '/hero2.png']
  const [showSupporting, setShowSupporting] = useState(false)
  const supportingRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    // Trigger supporting line fade-in after CTA appears
    const timer = setTimeout(() => {
      setShowSupporting(true)
    }, 150)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image Carousel */}
      <BackgroundCarousel
        images={heroImages}
        fadeDuration={1000}
        interval={11000}
        isPaused={isOpen}
      />
      
      {/* Content */}
      <div className="container-custom relative z-30">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h1 className="heading-1 text-white mb-12 leading-tight drop-shadow-lg">
            Dashboards designed for decisions.
          </h1>
          
          {/* Primary CTA */}
          <div className="mb-6">
            <button 
              onClick={openModal} 
              className="btn-primary min-w-[240px] shadow-lg"
            >
              Book a 30-minute discovery call
            </button>
          </div>

          {/* Supporting Line - Below CTA */}
          <p
            ref={supportingRef}
            className={`text-sm md:text-base text-gray-300/90 drop-shadow-sm transition-opacity duration-700 md:whitespace-nowrap ${
              showSupporting ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Business intelligence consulting for leadership teams who need clarity, trust, and decision-ready insights.
          </p>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-20" />
    </section>
  )
}
