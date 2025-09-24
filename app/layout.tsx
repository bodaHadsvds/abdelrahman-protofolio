import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Abdelrahman Mostafa - Frontend Developer',
  description: 'Frontend Developer specializing in React, Next.js, and modern web technologies. Creating beautiful, responsive, and user-friendly web applications.',
  keywords: 'frontend developer, react developer, next.js, web developer, javascript, typescript, portfolio',
  authors: [{ name: 'Abdelrahman Mostafa' }],
  openGraph: {
    title: 'Abdelrahman Mostafa - Frontend Developer',
    description: 'Frontend Developer specializing in React, Next.js, and modern web technologies.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}