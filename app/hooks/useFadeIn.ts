'use client'

import { useEffect, useRef, useState } from 'react'

interface UseFadeInOptions {
  threshold?: number
  delay?: number
  stagger?: number
}

export function useFadeIn(options: UseFadeInOptions = {}) {
  const { threshold = 0.1, delay = 0, stagger = 0 } = options
  const [isVisible, setIsVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true)
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current)
      }
    }
  }, [threshold])

  const getStyle = (index: number = 0) => ({
    transition: prefersReducedMotion
      ? 'opacity 0.6s ease-out'
      : 'opacity 0.8s ease-out, transform 0.8s ease-out',
    transitionDelay: prefersReducedMotion
      ? '0ms'
      : `${delay + index * stagger}ms`,
    opacity: isVisible || prefersReducedMotion ? 1 : 0,
    transform:
      isVisible || prefersReducedMotion
        ? 'translateY(0)'
        : 'translateY(20px)',
  })

  return { elementRef, getStyle, isVisible, prefersReducedMotion }
}
