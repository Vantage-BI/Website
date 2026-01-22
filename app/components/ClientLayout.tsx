'use client'

import { CalendlyProvider } from './CalendlyProvider'

const CALENDLY_URL = 'https://calendly.com/abhishek-vantage-bi/30min'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return <CalendlyProvider url={CALENDLY_URL}>{children}</CalendlyProvider>
}
