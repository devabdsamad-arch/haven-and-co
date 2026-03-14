import type { Metadata } from 'next'
import LenisProvider from '@/components/LenisProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Haven & Co — Exceptional Homes for Exceptional People',
    template: '%s | Haven & Co',
  },
  description:
    'Haven & Co is an ultra-premium real estate agency dealing exclusively in penthouses, private villas, and waterfront estates.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}