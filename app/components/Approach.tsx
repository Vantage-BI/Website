'use client'

import { useFadeIn } from '../hooks/useFadeIn'

export default function Approach() {
  const steps = [
    {
      number: '01',
      title: 'Start with the decisions',
      description: 'We learn what choices leadership faces and when decisions must be made.',
      gradient: 'from-primary-red/25 via-secondary-red/15 to-soft-cream/60',
      borderTint: 'border-primary-red/20',
      colSpan: 'col-span-2',
    },
    {
      number: '02',
      title: 'Define what matters',
      description: 'We identify the metrics and KPIs that drive real business outcomes.',
      gradient: 'from-secondary-red/20 via-primary-red/18 to-soft-cream/50',
      borderTint: 'border-secondary-red/20',
      colSpan: 'col-span-1',
    },
    {
      number: '03',
      title: 'Design for trust',
      description: 'We build dashboards that leaders can read, trust, and act on without explanation.',
      gradient: 'from-primary-red/22 via-soft-cream/55 to-light-peach/40',
      borderTint: 'border-primary-red/20',
      colSpan: 'col-span-1',
    },
    {
      number: '04',
      title: 'Enable action',
      description: 'You get insights that are clear, timely, and built for the decisions you need to make.',
      gradient: 'from-soft-cream/50 via-primary-red/15 to-secondary-red/18',
      borderTint: 'border-secondary-red/20',
      colSpan: 'col-span-2',
    },
  ]

  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 100 })

  return (
    <section
      ref={elementRef}
      id="approach"
      className="section-padding bg-gray-50"
    >
      <div className="container-custom">
        <div
          className="max-w-3xl mx-auto text-center mb-16"
          style={getStyle(0)}
        >
          <h2 className="heading-2 text-gray-900 mb-4">How We Work</h2>
        </div>
        <div className="max-w-7xl mx-auto">
          {/* Desktop: Bento Grid - 3 columns */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`${step.colSpan} rounded-xl bg-gradient-to-br ${step.gradient} min-h-[240px] relative overflow-hidden border ${step.borderTint} shadow-lg`}
                style={getStyle(index + 1)}
              >
                {/* Inner Content Wrapper with Reduced White Overlay */}
                <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-xl" />
                
                {/* Content - Centered Vertically and Horizontally */}
                <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
                  {/* Step Number - Small and Secondary */}
                  <div className="mb-3">
                    <span className="text-xs font-medium text-gray-500 tracking-wider uppercase">
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-800 leading-snug max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Stack cards */}
          <div className="grid grid-cols-1 lg:hidden gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`rounded-xl bg-gradient-to-br ${step.gradient} min-h-[240px] relative overflow-hidden border ${step.borderTint} shadow-lg`}
                style={getStyle(index + 1)}
              >
                {/* Inner Content Wrapper with Reduced White Overlay */}
                <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-xl" />
                
                {/* Content - Centered Vertically and Horizontally */}
                <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
                  {/* Step Number - Small and Secondary */}
                  <div className="mb-3">
                    <span className="text-xs font-medium text-gray-500 tracking-wider uppercase">
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-800 leading-snug max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
