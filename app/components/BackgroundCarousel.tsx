'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

interface BackgroundCarouselProps {
  images: string[]
  fadeDuration?: number
  interval?: number
  isPaused?: boolean
}

export default function BackgroundCarousel({
  images,
  fadeDuration = 1000,
  interval = 11000,
  isPaused = false,
}: BackgroundCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const prefersReducedMotion = useRef(false)

  // Check for prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      prefersReducedMotion.current = mediaQuery.matches

      const handleChange = (e: MediaQueryListEvent) => {
        prefersReducedMotion.current = e.matches
      }

      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  // Auto-rotate logic
  useEffect(() => {
    // Don't auto-rotate if paused, reduced motion, or only one image
    if (isPaused || prefersReducedMotion.current || images.length <= 1) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    const nextImage = () => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }

    intervalRef.current = setInterval(nextImage, interval)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [images.length, interval, fadeDuration, isPaused])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((image, index) => {
        const isActive = index === currentIndex

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            style={{
              transitionDuration: `${fadeDuration}ms`,
            }}
          >
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              priority={index === 0}
              quality={90}
              sizes="100vw"
            />
          </div>
        )
      })}
      {/* Dark gradient overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/45 z-20" />
    </div>
  )
}
