import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Modern E-commerce Platform | Next.js + TypeScript + PostgreSQL',
  description: 'A modern, full-stack e-commerce platform built with Next.js 14, TypeScript, PostgreSQL, and Stripe. Perfect for showcasing Upwork portfolio skills.',
  keywords: 'ecommerce, nextjs, typescript, postgresql, stripe, upwork, portfolio',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Modern E-commerce Platform',
    description: 'Full-stack e-commerce solution with modern tech stack',
    type: 'website',
    locale: 'en_US',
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
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
