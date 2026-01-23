'use client'

import { useFadeIn } from '../hooks/useFadeIn'

interface Step {
  number: string
  title: string
  description: string
  output: string
  icon: string
}

export default function Approach() {
  const steps: Step[] = [
    {
      number: '01',
      title: 'Understand the Decisions',
      description:
        'We map leadership\'s real decision moments—what must be decided, when, and with what confidence.',
      output: 'Decision map + executive question framework',
      icon: 'decision',
    },
    {
      number: '02',
      title: 'Define What Matters',
      description:
        'We align metrics and KPIs so leadership agrees on the numbers that matter.',
      output: 'Governed metric definitions + semantic blueprint',
      icon: 'metrics',
    },
    {
      number: '03',
      title: 'Design for Trust & Clarity',
      description:
        'We design dashboards optimized for cognition—clear, fast, and aligned to decision workflows.',
      output: 'Executive dashboards + semantic layer',
      icon: 'design',
    },
    {
      number: '04',
      title: 'Validate & Embed',
      description:
        'We test accuracy and usability, then embed dashboards into leadership routines.',
      output: 'QA validation + decision cadence integration',
      icon: 'validate',
    },
    {
      number: '05',
      title: 'Ongoing Decision Partnership',
      description:
        'We continuously refine analytics as business priorities evolve.',
      output: 'Monthly review + iteration roadmap',
      icon: 'partnership',
    },
  ]

  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 80 })

  // Simple SVG icon components
  const IconComponent = ({ type }: { type: string }) => {
    switch (type) {
      case 'decision':
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
        )
      case 'metrics':
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        )
      case 'design':
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
            />
          </svg>
        )
      case 'validate':
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        )
      case 'partnership':
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section
      ref={elementRef}
      id="approach"
      className="section-padding bg-white"
    >
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div
            className="text-center max-w-4xl mx-auto mb-16"
            style={getStyle(0)}
          >
            <p className="section-label text-gray-500 mb-4">
              How We Work
            </p>
            <h2
              className="heading-2 mb-6 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #e53935, #eb6562, #cd1e1a)',
              }}
            >
              From decisions to dashboards leaders trust
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              A structured pathway to decision-ready business intelligence.
            </p>
          </div>

          {/* Desktop: Horizontal Timeline */}
          <div className="hidden lg:flex items-start gap-6 overflow-x-auto pb-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-6 flex-shrink-0">
                {/* Step Card */}
                <div
                  className="w-80 rounded-xl bg-gradient-to-br from-soft-cream/40 via-white to-soft-cream/20 p-8 shadow-md border border-gray-100"
                  style={getStyle(index + 1)}
                >
                  {/* Icon Circle */}
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-red/15 via-secondary-red/10 to-soft-cream/30 flex items-center justify-center text-primary-red mb-4">
                      <IconComponent type={step.icon} />
                    </div>
                    <span className="text-xs font-semibold text-primary-red uppercase tracking-wider" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="heading-3 text-gray-900 mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-gray-700 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Output */}
                  <div className="pt-4 border-t border-gray-200/50">
                    <p className="text-sm text-gray-500">
                      <span className="font-medium text-gray-600">Output:</span>{' '}
                      {step.output}
                    </p>
                  </div>
                </div>

                {/* Arrow (not after last step) */}
                {index < steps.length - 1 && (
                  <div className="flex items-center pt-8 flex-shrink-0">
                    <div className="flex items-center gap-1 text-gray-300">
                      <span className="text-2xl font-light">&gt;&gt;</span>
                      <span className="text-2xl font-light">&gt;</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: Scrollable Carousel */}
          <div className="lg:hidden">
            <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 scrollbar-hide -mx-6 px-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-6 flex-shrink-0 snap-start"
                >
                  {/* Step Card */}
                  <div
                    className="w-80 rounded-xl bg-gradient-to-br from-soft-cream/40 via-white to-soft-cream/20 p-8 shadow-md border border-gray-100"
                    style={getStyle(index + 1)}
                  >
                    {/* Icon Circle */}
                    <div className="mb-6">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-red/15 via-secondary-red/10 to-soft-cream/30 flex items-center justify-center text-primary-red mb-4">
                        <IconComponent type={step.icon} />
                      </div>
                      <span className="text-xs font-semibold text-primary-red uppercase tracking-wider" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                        {step.number}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="heading-3 text-gray-900 mb-4">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-base text-gray-700 leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Output */}
                    <div className="pt-4 border-t border-gray-200/50">
                      <p className="text-sm text-gray-500">
                        <span className="font-medium text-gray-600">Output:</span>{' '}
                        {step.output}
                      </p>
                    </div>
                  </div>

                  {/* Arrow (not after last step) */}
                  {index < steps.length - 1 && (
                    <div className="flex items-center pt-8 flex-shrink-0">
                      <div className="flex items-center gap-1 text-gray-300">
                        <span className="text-2xl font-light">&gt;&gt;</span>
                        <span className="text-2xl font-light">&gt;</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
