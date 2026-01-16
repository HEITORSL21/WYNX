import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import '../styles/globals.css'
import { Providers } from '@/components/Providers'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CookieConsent from '@/components/CookieConsent'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ 
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://wynx.app'),
  title: {
    default: 'WYNX - Estoque que vende',
    template: '%s | WYNX'
  },
  description: 'Controle em tempo real. Descrições que convertem. Menos ruptura, mais venda. WYNX é o app de estoque com assistente criativo por AI.',
  keywords: ['estoque', 'inventário', 'AI', 'inteligência artificial', 'varejo', 'e-commerce', 'PDV', 'gestão'],
  authors: [{ name: 'WYNX Team', url: 'https://wynx.app' }],
  creator: 'WYNX',
  publisher: 'WYNX',
  
  // Configuração completa de favicon
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
  },
  
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://wynx.app',
    siteName: 'WYNX',
    title: 'WYNX - Estoque que vende',
    description: 'Controle em tempo real. Descrições que convertem. Menos ruptura, mais venda.',
    images: [
      {
        url: '/og-image.png', // Apenas caminho relativo, não use @/
        width: 1200,
        height: 630,
        alt: 'WYNX - Estoque que vende',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WYNX - Estoque que vende',
    description: 'Controle em tempo real. Descrições que convertem. Menos ruptura, mais venda.',
    images: ['/twitter-image.png'], // Apenas caminho relativo
    creator: '@wynxapp',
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
  verification: {
    google: 'google-site-verification-code',
  },
  manifest: '/manifest.json',
  themeColor: '#FFD9E8',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        {/* Meta tags essenciais */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Favicon - backup para navegadores mais antigos */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Theme Color para navegadores e PWA */}
        <meta name="theme-color" content="#FFD9E8" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#1a1a1a" media="(prefers-color-scheme: dark)" />
        
        {/* Microsoft Tiles */}
        <meta name="msapplication-TileColor" content="#FFD9E8" />
        <meta name="msapplication-TileImage" content="/mstile-144x144.png" />
        
        {/* Apple PWA tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        {/* Preconnect para melhor performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Pular para o conteúdo
        </a>
        <Providers>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  )
}