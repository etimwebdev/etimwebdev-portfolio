import './globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from './components/ThemeProvider'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'

export const metadata: Metadata = {
  title: 'Etim - Web Developer & Technical Consultant',
  description: 'Professional portfolio of Etim - Web Developer, Software Developer, UI/UX Designer, and Technical Consultant',
  keywords: 'web developer, software developer, UI/UX designer, technical consultant, React, Next.js, JavaScript, PHP',
  authors: [{ name: 'Etim Ndon' }],
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: [
      {
        url: '/images/favicon.ico',
        sizes: '32x32',
      },
      {
        url: '/images/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/images/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: {
      url: '/images/apple-touch-icon.png',
      sizes: '180x180',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main>{children}</main>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}