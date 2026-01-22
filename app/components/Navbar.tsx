'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useCalendly } from './CalendlyProvider'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { openModal } = useCalendly()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const handleBookCall = () => {
    openModal()
    closeMobileMenu()
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 md:px-6">
      <div className="container-custom">
        <div
          className={`flex h-16 items-center justify-between rounded-full px-6 md:px-8 transition-all duration-300 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md border border-gray-200/50 shadow-lg shadow-black/5'
              : 'bg-white/80 backdrop-blur-sm border border-gray-100/50 shadow-md shadow-black/3'
          }`}
        >
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="block">
              <Image
                src="/logo.png"
                alt="Vantage"
                width={140}
                height={40}
                className="h-8 w-auto"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-primary-red transition-colors font-medium text-sm"
            >
              Services
            </a>
            <a
              href="#approach"
              className="text-gray-700 hover:text-primary-red transition-colors font-medium text-sm"
            >
              How We Work
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-primary-red transition-colors font-medium text-sm"
            >
              About
            </a>
            <button
              onClick={openModal}
              className="btn-primary text-sm px-6 py-2.5"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-primary-red transition-colors"
            aria-label="Toggle menu"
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
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="container-custom mt-2">
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out rounded-2xl ${
            isMobileMenuOpen
              ? 'max-h-96 opacity-100 bg-white/95 backdrop-blur-md border border-gray-200/50 shadow-lg'
              : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-6 px-6 space-y-4">
            <a
              href="#services"
              onClick={closeMobileMenu}
              className="block text-gray-700 hover:text-primary-red transition-colors font-medium py-2"
            >
              Services
            </a>
            <a
              href="#approach"
              onClick={closeMobileMenu}
              className="block text-gray-700 hover:text-primary-red transition-colors font-medium py-2"
            >
              How We Work
            </a>
            <a
              href="#about"
              onClick={closeMobileMenu}
              className="block text-gray-700 hover:text-primary-red transition-colors font-medium py-2"
            >
              About
            </a>
            <button
              onClick={handleBookCall}
              className="btn-primary text-sm px-6 py-2.5 mt-2"
            >
              Book a Call
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
