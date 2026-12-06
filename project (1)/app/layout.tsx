import { Analytics } from '@vercel/analytics/next'
import { Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: { default: 'Aadhi Fitness Club | Stronger Together', template: '%s | Aadhi Fitness Club' },
  description:
    'A premier unisex fitness centre in Madurai – Iyer Bungalow featuring imported Japanese-technology equipment, certified coaching led by Master Babuji, and supportive programs for every goal.',
  generator: 'v0.app',
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%20From%202026-12-05%2017-38-21-AbnfyhGceDNQCWbU7bYiPj38gmCJlf.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0B0D12',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakartaSans.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] text-[#111318] antialiased font-sans selection:bg-[#C8232C] selection:text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
