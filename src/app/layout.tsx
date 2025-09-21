import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MagTouch - 磁力数据采集与可视化平台',
  description: '专业的磁力数据采集与可视化平台，通过485接口采集3个磁探头的实时数据，提供磁力图可视化、危险点检测等功能。',
  keywords: '磁力数据,数据采集,可视化,磁力图,485接口,磁探头',
  authors: [{ name: 'MagTouch Team' }],
  creator: 'MagTouch',
  publisher: 'MagTouch',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://magtouch.netlify.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MagTouch - 磁力数据采集与可视化平台',
    description: '专业的磁力数据采集与可视化平台，通过485接口采集3个磁探头的实时数据，提供磁力图可视化、危险点检测等功能。',
    url: 'https://magtouch.netlify.app',
    siteName: 'MagTouch',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MagTouch - 磁力数据采集与可视化平台',
      },
    ],
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MagTouch - 磁力数据采集与可视化平台',
    description: '专业的磁力数据采集与可视化平台，通过485接口采集3个磁探头的实时数据，提供磁力图可视化、危险点检测等功能。',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
