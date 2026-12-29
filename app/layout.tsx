import './globals.css'
import type { Metadata } from 'next'
import { Atkinson_Hyperlegible, Pixelify_Sans } from 'next/font/google'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const pixel = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixel' })
const body = Atkinson_Hyperlegible({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-body' })

export const metadata: Metadata = {
  title: {
    default: 'Ali – Portfolio',
    template: '%s | Ali'
  },
  description: 'Personal portfolio showcasing projects, writing, and tools.',
  openGraph: {
    title: 'Ali – Portfolio',
    description: 'Projects, writing, and tools I build.',
    url: 'https://alihussin.com',
    siteName: 'Ali',
    locale: 'en_US',
    type: 'website'
  },
  metadataBase: new URL('https://alihussin.com')
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="portfoolio" className={`${pixel.variable} ${body.variable} font-sans`}>
      <body className="min-h-screen flex flex-col bg-soil text-paper">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
