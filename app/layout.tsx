import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { Providers } from '@/components/providers'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'Taurus Maroc | Électroménager Taurus, Solac et Mellerware',
    template: '%s | Taurus Maroc',
  },
  description:
    'Blenders, air fryers, cafetières, aspirateurs et beauté : l’électroménager Taurus, Solac et Mellerware livré partout au Maroc, avec paiement à la livraison et garantie 2 ans.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#004c97',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${manrope.variable} bg-background`}>
      <body className="antialiased">
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
