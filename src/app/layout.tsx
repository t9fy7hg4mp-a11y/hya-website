import type { Metadata, Viewport } from 'next';
import { Manrope, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Hannah Youth Ambassadors | Empowering Young People. Nurturing Hope. Transforming Communities.',
    template: '%s | Hannah Youth Ambassadors',
  },
  description: 'Hannah Youth Ambassadors empowers children and young people through education, psychosocial support, mentorship and personal development in Gugulethu, Cape Town.',
  keywords: [
    'Hannah Youth Ambassadors',
    'HYA',
    'youth development',
    'Gugulethu',
    'Cape Town',
    'afterschool programme',
    'youth mentorship',
    'educational support',
    'psychosocial support',
    'grief support',
    'life skills',
    'youth empowerment',
    'nonprofit South Africa',
  ],
  authors: [{ name: 'Hannah Youth Ambassadors' }],
  creator: 'Hannah Youth Ambassadors',
  publisher: 'Hannah Youth Ambassadors',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://hya.org.za',
    siteName: 'Hannah Youth Ambassadors',
    title: 'Hannah Youth Ambassadors | Empowering Young People. Nurturing Hope. Transforming Communities.',
    description: 'Hannah Youth Ambassadors empowers children and young people through education, psychosocial support, mentorship and personal development in Gugulethu, Cape Town.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Hannah Youth Ambassadors - Empowering Young People',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hannah Youth Ambassadors',
    description: 'Empowering young people. Nurturing hope. Transforming communities.',
    images: ['/images/og-default.jpg'],
  },
  verification: {
    google: 'google-site-verification-placeholder',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F5EF' },
    { media: '(prefers-color-scheme: dark)', color: '#142B45' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-ZA"
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}