import type { Metadata } from 'next'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ClientLayout from './components/ClientLayout'

export const metadata: Metadata = {
  title: 'Vantage - Business Intelligence Consulting',
  description: 'Transform your data into strategic advantage with Vantage. Expert business intelligence consulting for forward-thinking enterprises.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientLayout>
      </body>
    </html>
  )
}
