import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gies Pathfinder — Interactive Decision-Support System',
  description: 'Helping Gies College of Business students discover their ideal major and career path through guided self-assessment and exploration.',
  keywords: ['Gies', 'Business', 'Major', 'Career', 'Advising', 'UIUC', 'Pathfinder'],
  authors: [{ name: 'Rian Patel' }],
  creator: 'Rian Patel',
  publisher: 'Gies College of Business',
  robots: 'index, follow',
  openGraph: {
    title: 'Gies Pathfinder',
    description: 'Interactive decision-support system for Gies College of Business students',
    type: 'website',
    siteName: 'Gies Pathfinder',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gies Pathfinder',
    description: 'Helping Gies students find their path',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme) {
                    document.documentElement.setAttribute('data-theme', theme);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  )
}