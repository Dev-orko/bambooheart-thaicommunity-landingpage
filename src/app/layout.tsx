import type { Metadata } from 'next'
import { Inter, Dancing_Script } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'Bambooheart - Thailand Community Platform',
  description: 'Connect with travellers, locals, and expats in Thailand. Join an authentic friendship-first community platform for meaningful connections.',
  keywords: 'Thailand, community, travel, expats, locals, friends, meetups, events, Bangkok, Chiang Mai',
  authors: [{ name: 'Bambooheart' }],
  openGraph: {
    title: 'Bambooheart - Thailand Community Platform',
    description: 'Connect with travellers, locals, and expats in Thailand',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${dancingScript.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  )
}
