import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MINTQ - 1st Capstone',
  description: 'MINTQ Capstone Project',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
