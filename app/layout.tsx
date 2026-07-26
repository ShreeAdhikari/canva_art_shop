import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StickyCartCta from '../components/layout/StickyCartCta';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Canvas Print Shop',
  description: 'A premium canvas art shop experience with curated collections and elegant product navigation.',
  openGraph: {
    title: 'Canvas Print Shop',
    description: 'A premium canvas art shop experience with curated collections and elegant product navigation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canvas Print Shop',
    description: 'A premium canvas art shop experience with curated collections and elegant product navigation.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.analytics = window.analytics || []; function track() { window.analytics.push(arguments); }",
          }}
        />
      </head>
      <body className="min-h-full bg-canvas text-[var(--color-text-primary)]">
        <a href="#content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCartCta />
      </body>
    </html>
  );
}
