'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { useFadeIn } from '../hooks/useFadeIn'
import { useCalendly } from './CalendlyProvider'

interface CaseStudy {
  tag: string
  headline: string
  situation: string
  fix: string
  result: string
  clientName: string
  theme: ThemeKey
}

type ThemeKey = 'theme-1' | 'theme-2' | 'theme-3'

export default function ClientOutcomes() {
  const { openModal } = useCalendly()

  const caseStudies: CaseStudy[] = useMemo(
    () => [
    {
      tag: 'Finance',
      headline: '30% faster month-end decision reviews',
      situation:
        'Finance team spent 3 days each month reconciling data across multiple systems before leadership could review results.',
      fix: 'Built a unified executive dashboard that automatically reconciles and presents month-end metrics in real-time.',
      result:
        'Leadership now reviews and makes decisions on the first day of the month, accelerating planning cycles.',
      clientName: 'Mid-market retailer',
      theme: 'theme-1',
    },
    {
      tag: 'Ops',
      headline: '50% reduction in inventory holding costs',
      situation:
        'Operations lacked visibility into inventory velocity and demand patterns, leading to overstocking and stockouts.',
      fix: 'Designed an inventory performance dashboard with demand forecasting and velocity metrics.',
      result:
        'Operations team now makes data-driven inventory decisions, reducing carrying costs while improving availability.',
      clientName: 'Regional bank',
      theme: 'theme-2',
    },
    {
      tag: 'Leadership',
      headline: 'Board packs prepared in 2 hours instead of 2 days',
      situation:
        'Executive team spent days manually compiling board reports from disconnected data sources.',
      fix: 'Created a board-ready dashboard that automatically aggregates key metrics and presents them in a decision-ready format.',
      result:
        'Leadership can now prepare board materials on-demand, enabling more frequent and timely strategic reviews.',
      clientName: 'Manufacturing group',
      theme: 'theme-3',
    },
    ],
    []
  )

  const themeClasses: Record<ThemeKey, { gradient: string; gradientActive: string }> =
    {
      'theme-1': {
        gradient: 'from-primary-red/10 via-soft-cream/20 to-white',
        gradientActive: 'from-white via-[#fdf1e7] to-white',
      },
      'theme-2': {
        gradient: 'from-secondary-red/10 via-soft-cream/25 to-white',
        gradientActive: 'from-white via-[#fdf1e7] to-white',
      },
      'theme-3': {
        gradient: 'from-primary-red/8 via-soft-cream/22 to-white',
        gradientActive: 'from-white via-[#fdf1e7] to-white',
      },
    }

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'animNext' | 'animPrev' | 'resetNext' | 'resetPrev'>('idle')

  // We keep exactly 3 slide layers mounted (ids 0/1/2) and rotate them through positions.
  // `posIds` describes which slide id is currently at left/center/right positions.
  const [posIds, setPosIds] = useState<[0 | 1 | 2, 0 | 1 | 2, 0 | 1 | 2]>([0, 1, 2])
  // `indexById` maps slide id -> caseStudy index (content).
  const [indexById, setIndexById] = useState<Record<0 | 1 | 2, number>>({
    0: (caseStudies.length + 0 - 1) % caseStudies.length, // left
    1: 0, // center
    2: (0 + 1) % caseStudies.length, // right
  })

  const activeIndex = indexById[posIds[1]]
  const autoAdvanceTimerRef = useRef<NodeJS.Timeout | null>(null)
  const resumeAtRef = useRef<number>(0)
  const transitionLockRef = useRef(false)
  const { elementRef, getStyle } = useFadeIn({ delay: 100, stagger: 50 })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }
  }, [])

  const pauseAfterInteraction = (ms: number = 2500) => {
    resumeAtRef.current = Date.now() + ms
  }

  const canAutoplay = !prefersReducedMotion && !isHovered && !isDragging && phase === 'idle' && Date.now() >= resumeAtRef.current

  useEffect(() => {
    if (!canAutoplay) {
      if (autoAdvanceTimerRef.current) clearInterval(autoAdvanceTimerRef.current)
      return
    }
    autoAdvanceTimerRef.current = setInterval(() => {
      triggerNext(true)
    }, 5000)
    return () => {
      if (autoAdvanceTimerRef.current) clearInterval(autoAdvanceTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canAutoplay])

  const variants: Variants = {
    left: {
      x: '-55%',
      scale: 0.93,
      opacity: 0.45,
      filter: 'blur(1px)',
    },
    center: {
      x: '0%',
      scale: 1,
      opacity: 1,
      filter: 'blur(0px)',
    },
    right: {
      x: '55%',
      scale: 0.93,
      opacity: 0.45,
      filter: 'blur(1px)',
    },
    farLeft: {
      x: '-110%',
      scale: 0.9,
      opacity: 0,
      filter: 'blur(2px)',
    },
    farRight: {
      x: '110%',
      scale: 0.9,
      opacity: 0,
      filter: 'blur(2px)',
    },
  }

  const spring = {
    type: 'spring' as const,
    stiffness: 180,
    damping: 28,
    mass: 0.9,
  }

  const opacityTransition = {
    duration: 0.25,
    ease: [0.4, 0, 0.2, 1] as [number, number, number, number], // easeInOut
  }

  const posForId = (id: 0 | 1 | 2) => {
    const idx = posIds.indexOf(id)
    return idx === 0 ? 'left' : idx === 1 ? 'center' : 'right'
  }

  const animateTargetFor = (pos: 'left' | 'center' | 'right') => {
    if (phase === 'idle') return pos
    if (phase === 'animNext') {
      if (pos === 'left') return 'farLeft'
      if (pos === 'center') return 'left'
      return 'center'
    }
    if (phase === 'animPrev') {
      if (pos === 'right') return 'farRight'
      if (pos === 'center') return 'right'
      return 'center'
    }
    if (phase === 'resetNext') {
      // after animNext we jump the recycled slide to farRight (invisible) before letting it ease into right peek
      if (pos === 'right') return 'farRight'
      return pos
    }
    // resetPrev
    if (pos === 'left') return 'farLeft'
    return pos
  }

  const advanceIndicesNext = () => {
    const leftId = posIds[0]
    const centerId = posIds[1]
    const rightId = posIds[2]
    const nextOfRight = (indexById[rightId] + 1) % caseStudies.length

    // rotate positions: left <- center, center <- right, right <- left (recycled)
    setPosIds([centerId, rightId, leftId])
    setIndexById((prev) => ({
      ...prev,
      [leftId]: nextOfRight, // recycled id becomes new right content after rotation
    }))
  }

  const advanceIndicesPrev = () => {
    const leftId = posIds[0]
    const centerId = posIds[1]
    const rightId = posIds[2]
    const prevOfLeft = (indexById[leftId] - 1 + caseStudies.length) % caseStudies.length

    // rotate positions: right <- center, center <- left, left <- right (recycled)
    setPosIds([rightId, leftId, centerId])
    setIndexById((prev) => ({
      ...prev,
      [rightId]: prevOfLeft, // recycled id becomes new left content after rotation
    }))
  }

  const triggerNext = (isAuto: boolean = false) => {
    if (transitionLockRef.current || phase !== 'idle') return
    transitionLockRef.current = true
    if (!isAuto) pauseAfterInteraction()
    setPhase('animNext')
  }

  const triggerPrev = () => {
    if (transitionLockRef.current || phase !== 'idle') return
    transitionLockRef.current = true
    pauseAfterInteraction()
    setPhase('animPrev')
  }

  const goToSlide = (targetIndex: number) => {
    if (targetIndex === activeIndex) return
    pauseAfterInteraction(3000)
    // Choose shortest direction for 3 slides: just step until match.
    // With only 3 items this is simple.
    const nextIndex = (activeIndex + 1) % caseStudies.length
    if (targetIndex === nextIndex) {
      triggerNext(false)
      return
    }
    triggerPrev()
  }

  useEffect(() => {
    if (phase === 'resetNext') {
      const raf = requestAnimationFrame(() => {
        setPhase('idle')
        transitionLockRef.current = false
      })
      return () => cancelAnimationFrame(raf)
    }
    if (phase === 'resetPrev') {
      const raf = requestAnimationFrame(() => {
        setPhase('idle')
        transitionLockRef.current = false
      })
      return () => cancelAnimationFrame(raf)
    }
    return
  }, [phase])

  return (
    <section
      ref={elementRef}
      id="client-outcomes"
      className="section-padding bg-gradient-to-b from-white via-soft-cream/40 to-white relative overflow-hidden"
    >
      {/* Corner Radial Gradient Tints */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-soft-cream/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-light-peach/15 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header Block */}
          <div
            className="text-center max-w-4xl mx-auto mb-20 relative"
            style={getStyle(0)}
          >
            {/* Eyebrow Label */}
            <p className="section-label text-gray-500 mb-4">
              CLIENT OUTCOMES
            </p>

            {/* Title */}
            <h2 className="heading-2 text-gray-900 mb-6">
              Outcomes leaders can feel
            </h2>

            {/* Sub-positioning Statement */}
            <p className="body-large text-gray-600 max-w-3xl mx-auto mb-8">
              Decision-ready Power BI and KPI governance that reduces cycle time,
              improves trust, and drives action.
            </p>

            {/* Decorative Divider */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <div className="h-px w-12 bg-primary-red/20"></div>
              <div className="flex gap-1">
                <div className="w-1 h-1 rounded-full bg-primary-red/30"></div>
                <div className="w-1 h-1 rounded-full bg-primary-red/30"></div>
                <div className="w-1 h-1 rounded-full bg-primary-red/30"></div>
              </div>
              <div className="h-px w-12 bg-primary-red/20"></div>
            </div>
          </div>

          {/* Carousel Stage (stable, no reflow) */}
          <div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={getStyle(1)}
          >
            <motion.div
              className="relative min-h-[660px] md:min-h-[640px] h-[660px] md:h-[640px] rounded-3xl overflow-hidden bg-transparent border border-gray-200/30 shadow-sm"
              style={{
                willChange: 'transform',
                transform: 'translateZ(0)',
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragStart={() => {
                setIsDragging(true)
                pauseAfterInteraction(3000)
              }}
              onDragEnd={(e, info) => {
                setIsDragging(false)
                const swipePower = Math.abs(info.offset.x) * info.velocity.x
                const threshold = 9000
                if (swipePower < -threshold || info.offset.x < -90) {
                  triggerNext(false)
                } else if (swipePower > threshold || info.offset.x > 90) {
                  triggerPrev()
                }
              }}
            >
              {/* Soft depth layer */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-soft-cream/35 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-light-peach/25 rounded-full blur-3xl" />
              </div>

              {/* Slides (exactly 3 layers) */}
              {[0, 1, 2].map((id) => {
                const pos = posForId(id as 0 | 1 | 2)
                const animateTo = animateTargetFor(pos)
                const study = caseStudies[indexById[id as 0 | 1 | 2]]
                const isActive = pos === 'center' && phase === 'idle'

                return (
                  <motion.div
                    key={id}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      translateX: '-50%',
                      translateY: '-50%',
                      willChange: 'transform',
                      transform: 'translateZ(0)',
                    }}
                    variants={variants}
                    initial={false}
                    animate={animateTo}
                    transition={
                      phase === 'resetNext' || phase === 'resetPrev'
                        ? { duration: 0 }
                        : {
                            ...spring,
                            opacity: opacityTransition,
                          }
                    }
                    onAnimationComplete={() => {
                      if (id !== posIds[2]) return
                      if (phase === 'animNext') {
                        advanceIndicesNext()
                        setPhase('resetNext')
                      }
                      if (phase === 'animPrev') {
                        advanceIndicesPrev()
                        setPhase('resetPrev')
                      }
                    }}
                  >
                    <div className="w-[720px] max-w-[92vw] min-h-[540px]">
                      <OutcomeCard
                        study={study}
                        isActive={isActive}
                        themeClasses={themeClasses}
                        openModal={openModal}
                      />
                    </div>
                  </motion.div>
                )
              })}

              {/* Arrow Controls (floating) */}
              <button
                type="button"
                onClick={() => {
                  pauseAfterInteraction(3000)
                  triggerPrev()
                }}
                className="absolute top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 shadow-md flex items-center justify-center hover:bg-white hover:shadow-lg transition-all duration-200 left-4 md:left-6"
                aria-label="Previous outcome"
              >
                <svg
                  className="w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  pauseAfterInteraction(3000)
                  triggerNext(false)
                }}
                className="absolute top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200 shadow-md flex items-center justify-center hover:bg-white hover:shadow-lg transition-all duration-200 right-4 md:right-6"
                aria-label="Next outcome"
              >
                <svg
                  className="w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </motion.div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-12">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-primary-red/90 w-8'
                    : 'bg-gray-300/70 hover:bg-gray-400/80 w-2'
                }`}
                aria-label={`Go to outcome ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Outcome Card Component
function OutcomeCard({
  study,
  isActive,
  themeClasses,
  openModal,
}: {
  study: CaseStudy
  isActive: boolean
  themeClasses: Record<'theme-1' | 'theme-2' | 'theme-3', { gradient: string; gradientActive: string }>
  openModal: () => void
}) {
  return (
    <div
      className={`rounded-2xl p-8 md:p-10 transition-all duration-300 ${
        isActive
          ? `bg-gradient-to-br ${themeClasses[study.theme].gradientActive}`
          : `bg-gradient-to-br ${themeClasses[study.theme].gradient}`
      } border border-gray-200/60 ${isActive ? 'shadow-2xl' : 'shadow-md'}`}
      style={{
        ...(isActive && {
          backgroundColor: '#ffffff',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          opacity: 1,
        }),
      }}
    >
      {/* Tag Pill */}
      <div className="mb-4">
        <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-red bg-primary-red/10 rounded-full uppercase tracking-wide">
          {study.tag}
        </span>
      </div>

      {/* Headline Outcome */}
      <h3 className="heading-3 text-gray-900 mb-6">{study.headline}</h3>

      {/* Situation → Fix */}
      <div className="space-y-3 mb-6">
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-700">Situation:</span>{' '}
          {study.situation}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-700">Fix:</span> {study.fix}
        </p>
      </div>

      {/* Result */}
      <div className="mb-6 pb-6 border-b border-gray-200/50">
        <p className="body-base text-gray-800">
          <span className="font-semibold text-gray-900">Result:</span>{' '}
          {study.result}
        </p>
      </div>

      {/* Client Name & CTA */}
      <div className="flex items-center justify-between">
        <p className="caption text-gray-600">{study.clientName}</p>
        <button
          onClick={openModal}
          className="text-sm font-medium text-primary-red hover:text-dark-red transition-colors duration-200"
        >
          Discuss a similar outcome →
        </button>
      </div>
    </div>
  )
}
