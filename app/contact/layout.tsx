import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact - Jason Victor Music',
  description: 'Get in touch with Jason Victor for keyboard lessons, course inquiries, or collaboration opportunities.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
