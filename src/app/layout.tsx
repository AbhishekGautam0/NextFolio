import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { SITE_TITLE, SITE_DESCRIPTION } from '@/lib/constants';
import { ThemeProvider } from '@/components/ThemeProvider';
import { MotionGraphicsShell } from '@/components/motion/MotionGraphicsShell';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf4ee' },
    { media: '(prefers-color-scheme: dark)', color: '#161920' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: '%s | Abhishek Gautam',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Shopify Developer',
    'Shopify Plus Developer',
    'Shopify Liquid Developer',
    'Figma to Shopify',
    'Shopify Speed Optimization',
    'GA4 Shopify Setup',
    'Shopify Customer Events',
    'Shopify Web Pixels API',
    'GTM Conversion Tracking',
    'Shopify CRO',
    'Abhishek Gautam',
  ],
  authors: [{ name: 'Abhishek Gautam', url: 'https://linkedin.com/in/abhishek-gautam-dev25' }],
  creator: 'Abhishek Gautam',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Abhishek Gautam | Shopify Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abhishek Gautam',
  jobTitle: 'Shopify Developer & Analytics Specialist',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Indore',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
  },
  sameAs: ['https://linkedin.com/in/abhishek-gautam-dev25'],
  knowsAbout: [
    'Shopify',
    'Shopify Plus',
    'Liquid',
    'JavaScript',
    'GA4',
    'Google Tag Manager',
    'Shopify Customer Events',
    'Shopify Web Pixels',
    'Speed Optimization',
    'CRO',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth overflow-x-clip">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen bg-background text-foreground overflow-x-clip`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionGraphicsShell />
          <Navbar />
          <main className="relative z-10 flex-grow w-full overflow-x-clip">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
