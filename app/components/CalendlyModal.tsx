'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'

interface CalendlyModalProps {
  isOpen: boolean
  onClose: () => void
  url: string
}

export default function CalendlyModal({ isOpen, onClose, url }: CalendlyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [isCalendlyLoaded, setIsCalendlyLoaded] = useState(false)

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      // Focus the close button when modal opens
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 100)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Handle ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Focus trap
  useEffect(() => {
    if (!isOpen) return

    const modal = modalRef.current
    if (!modal) return

    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement?.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement?.focus()
        }
      }
    }

    document.addEventListener('keydown', handleTabKey)
    return () => document.removeEventListener('keydown', handleTabKey)
  }, [isOpen])

  // Initialize Calendly widget when modal opens and script is loaded
  useEffect(() => {
    if (isOpen && isCalendlyLoaded && typeof window !== 'undefined' && (window as any).Calendly) {
      const calendlyContainer = document.getElementById('calendly-container')
      if (calendlyContainer) {
        // Clear any existing content
        calendlyContainer.innerHTML = ''
        // Initialize the inline widget
        ;(window as any).Calendly.initInlineWidget({
          url: url,
          parentElement: calendlyContainer,
        })
      }
    }
    // Cleanup: remove Calendly widget when modal closes
    return () => {
      if (!isOpen) {
        const calendlyContainer = document.getElementById('calendly-container')
        if (calendlyContainer) {
          calendlyContainer.innerHTML = ''
        }
      }
    }
  }, [isOpen, isCalendlyLoaded, url])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onLoad={() => setIsCalendlyLoaded(true)}
      />
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendly-modal-title"
        onClick={handleBackdropClick}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />

        {/* Modal Content */}
        <div
          ref={modalRef}
          className="relative bg-white rounded-xl shadow-2xl w-full max-w-[900px] h-[75vh] md:h-[80vh] flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 id="calendly-modal-title" className="text-xl font-semibold text-gray-900">
              Schedule a Consultation
            </h2>
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-red focus:ring-offset-2"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Calendly Container */}
          <div
            id="calendly-container"
            className="flex-1 overflow-hidden"
            style={{ minHeight: 0 }}
          />
        </div>
      </div>
    </>
  )
}
