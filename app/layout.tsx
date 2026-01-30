import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Jason Victor Music - Keyboard Tutor & Musician',
  description: 'Professional keyboard instructor and musician. Learn keyboard online with Jason Victor - Beginner to intermediate lessons, performance reels, and private tutoring.',
  keywords: ['keyboard lessons', 'music tutor', 'piano teacher', 'online music lessons', 'Jason Victor'],
  authors: [{ name: 'Jason Victor' }],
  openGraph: {
    title: 'Jason Victor Music - Keyboard Tutor & Musician',
    description: 'Professional keyboard instructor and musician offering online lessons and private tutoring.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Jason Victor Music',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
