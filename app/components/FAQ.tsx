'use client'

import { useState } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

interface FAQItem {
  id: string
  question: string
  answer: string
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      id: 'power-bi',
      question: 'Do you only work in Power BI?',
      answer:
        'While Power BI and the Microsoft ecosystem are core strengths, we also work with Snowflake, BigQuery, Databricks, and modern data stacks. The decision layer—how leadership uses data—is platform-agnostic. We optimize for clarity and trust regardless of your stack.',
    },
    {
      id: 'impact-speed',
      question: 'How fast can we see impact?',
      answer:
        'Most engagements show measurable improvements within 4-6 weeks. Initial dashboards typically deliver in 6-8 weeks, with optimization projects often showing results in 2-3 weeks. We prioritize quick wins that build momentum while working toward longer-term outcomes.',
    },
    {
      id: 'fix-dashboards',
      question: 'Can you fix dashboards without rebuilding everything?',
      answer:
        'Yes. We audit existing dashboards and optimize performance, clarity, and usability without full rebuilds. Many improvements come from query optimization, visual hierarchy, and metric alignment—changes that deliver impact without starting over.',
    },
    {
      id: 'leadership-teams',
      question: 'Do you work with leadership teams directly?',
      answer:
        'Absolutely. We partner directly with founders, CXOs, and leadership teams to understand decision workflows and design analytics that fit how you actually make decisions. Executive engagement is essential for building dashboards that get used.',
    },
    {
      id: 'cost',
      question: 'What does a typical engagement cost?',
      answer:
        'Engagements range from focused optimization projects ($15K-$40K) to comprehensive BI strategy and dashboard builds ($50K-$150K+). We tailor scope to your priorities and can start with a clarity audit to identify the highest-impact opportunities.',
    },
    {
      id: 'ongoing-support',
      question: 'Can you support us ongoing after delivery?',
      answer:
        'Yes. We offer retainer-based support for continuous optimization, metric governance, and adapting dashboards as business priorities evolve. Many clients start with a project and transition to ongoing partnership for sustained impact.',
    },
  ]

  const [openItems, setOpenItems] = useState<Set<string>>(new Set())
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 50 })

  const handleToggle = (id: string) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id)
    } else {
      newOpenItems.add(id)
    }
    setOpenItems(newOpenItems)
  }

  return (
    <section
      ref={elementRef}
      id="faq"
      className="section-padding bg-soft-cream"
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div
            className="text-center mb-12"
            style={getStyle(0)}
          >
            <h2 className="heading-2 text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openItems.has(faq.id)
              return (
                <div
                  key={faq.id}
                  className={`bg-white rounded-lg shadow-sm border-l-4 transition-all duration-300 ${
                    isOpen
                      ? 'border-primary-red shadow-md'
                      : 'border-transparent'
                  }`}
                  style={getStyle(index + 1)}
                >
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full text-left p-6 flex items-center justify-between focus:outline-none"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-8" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-base text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
