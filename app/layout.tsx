import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_SC } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { site } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const notoSansSC = Noto_Sans_SC({
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sc',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.title} · VPS 选购指南`, template: `%s · ${site.title}` },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: { siteName: site.name, locale: 'zh_CN', type: 'website' },
}

export const viewport: Viewport = {
  themeColor: '#F5F0E6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${notoSansSC.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
