'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import CalendlyModal from './CalendlyModal'

interface CalendlyContextType {
  openModal: () => void
  closeModal: () => void
  isOpen: boolean
}

const CalendlyContext = createContext<CalendlyContextType | undefined>(undefined)

export function useCalendly() {
  const context = useContext(CalendlyContext)
  if (!context) {
    throw new Error('useCalendly must be used within CalendlyProvider')
  }
  return context
}

interface CalendlyProviderProps {
  children: ReactNode
  url: string
}

export function CalendlyProvider({ children, url }: CalendlyProviderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  return (
    <CalendlyContext.Provider value={{ openModal, closeModal, isOpen }}>
      {children}
      <CalendlyModal isOpen={isOpen} onClose={closeModal} url={url} />
    </CalendlyContext.Provider>
  )
}
