import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Erkan Demirel | Eğitim & Danışmanlık',
  description: 'Uzman Eğitmen, Danışman, Müşteri Deneyimi Uzmanı. Liderlik, Satış, Koçluk ve Kurumsal Gelişim alanlarında eğitim ve danışmanlık hizmetleri.',
  keywords: ['eğitim', 'danışmanlık', 'koçluk', 'mentorluk', 'liderlik', 'satış eğitimi', 'kurumsal gelişim'],
  authors: [{ name: 'Erkan Demirel' }],
  openGraph: {
    title: 'Erkan Demirel | Eğitim & Danışmanlık',
    description: 'Uzman Eğitmen, Danışman, Müşteri Deneyimi Uzmanı',
    type: 'website',
    locale: 'tr_TR',
  },
}

export const viewport = {
  themeColor: '#FACC15',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
