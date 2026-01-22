'use client'

import { useCalendly } from './CalendlyProvider'
import { useFadeIn } from '../hooks/useFadeIn'

export default function Contact() {
  const { openModal } = useCalendly()
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 100 })

  return (
    <section
      ref={elementRef}
      id="contact"
      className="section-padding bg-gradient-to-br from-gray-900 via-gray-800 to-primary-red/10"
    >
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="heading-2 text-white mb-6"
            style={getStyle(0)}
          >
            If your dashboards don't give clear answers, let's fix that.
          </h2>
          <p
            className="body-large text-gray-300 mb-12 max-w-xl mx-auto"
            style={getStyle(1)}
          >
            No obligation. Just clarity.
          </p>
          <div className="flex justify-center" style={getStyle(2)}>
            <button
              onClick={openModal}
              className="btn-primary text-lg px-10 py-4"
            >
              Book a 30-minute discovery call
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
