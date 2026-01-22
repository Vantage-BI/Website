'use client'

import { useFadeIn } from '../hooks/useFadeIn'

export default function Services() {
  const services = [
    {
      label: 'Dashboard Design',
      title: 'Executive Power BI Dashboards',
      description:
        'Decision-ready dashboards designed for founders and CXOs, focused on clarity, speed, and trust.',
    },
    {
      label: 'Strategy',
      title: 'Business Intelligence Strategy & KPI Design',
      description:
        'KPI definition, reporting frameworks, and metric alignment to business objectives.',
    },
    {
      label: 'Optimization',
      title: 'Power BI Audit & Optimization',
      description:
        'Review and improvement of existing BI environments, performance, and executive usability.',
    },
    {
      label: 'Support',
      title: 'Ongoing BI & Analytics Support',
      description:
        'Retainer-based analytics support for leadership reporting and continuous improvement.',
    },
  ]

  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 100 })

  return (
    <section
      ref={elementRef}
      id="services"
      className="section-padding bg-soft-cream/30"
    >
      <div className="container-custom">
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          style={getStyle(0)}
        >
          <h2 className="heading-2 text-gray-900 mb-4">Services</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-primary-red/20 hover:shadow-xl hover:shadow-primary-red/5 hover:-translate-y-1"
              style={getStyle(index + 1)}
            >
              <div className="mb-4">
                <span className="text-xs font-semibold text-primary-red uppercase tracking-wider">
                  {service.label}
                </span>
              </div>
              <h3 className="heading-3 text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="body-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 pt-6 border-t border-gray-100 group-hover:border-primary-red/20 transition-colors">
                <div className="w-8 h-0.5 bg-primary-red/0 group-hover:bg-primary-red transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
