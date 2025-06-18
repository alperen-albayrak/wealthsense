import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WealthSense',
  description: 'Smart Financial Insights With AI',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
