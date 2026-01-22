'use client'

import { useFadeIn } from '../hooks/useFadeIn'

export default function Results() {
  const results = [
    {
      metric: '40%',
      description: 'Average reduction in time-to-insight for our clients',
      category: 'Efficiency',
    },
    {
      metric: '3.2x',
      description: 'Average ROI on BI investments within 18 months',
      category: 'Value',
    },
    {
      metric: '95%',
      description: 'Client satisfaction rate across all engagements',
      category: 'Quality',
    },
    {
      metric: '500+',
      description: 'Enterprise dashboards deployed and maintained',
      category: 'Scale',
    },
  ]

  const testimonials = [
    {
      quote:
        'Vantage transformed our data capabilities. Their strategic approach and technical excellence delivered results that exceeded our expectations.',
      author: 'Sarah Chen',
      role: 'Chief Data Officer',
      company: 'Fortune 500 Technology',
    },
    {
      quote:
        'Working with Vantage was a game-changer. They didn\'t just build dashboards—they built a data culture that drives our decision-making.',
      author: 'Michael Rodriguez',
      role: 'VP of Analytics',
      company: 'Global Financial Services',
    },
  ]

  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 100 })

  return (
    <section
      ref={elementRef}
      id="results"
      className="section-padding bg-gray-900 text-white"
    >
      <div className="container-custom">
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          style={getStyle(0)}
        >
          <h2 className="heading-2 text-white mb-4">Proven Results</h2>
          <p className="body-base text-gray-300">
            Measurable outcomes that demonstrate the impact of strategic
            business intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {results.map((result, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              style={getStyle(index + 1)}
            >
              <div className="text-5xl font-bold text-primary-red mb-3">
                {result.metric}
              </div>
              <p className="body-base text-gray-300 mb-2">
                {result.description}
              </p>
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                {result.category}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <h3
            className="heading-3 text-center text-white mb-12"
            style={getStyle(5)}
          >
            What Our Clients Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                style={getStyle(index + 6)}
              >
                <p className="body-base text-gray-200 mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-gray-400">
                    {testimonial.role}, {testimonial.company}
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
