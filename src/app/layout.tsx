import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Karigar Sahayak — Voice-First Vernacular AI & ODOP Provenance Platform',
  description:
    'Empowering Uttar Pradesh ODOP artisans with dialect-first voice cataloging, AI fair-price benchmarking, ONDC-ready listings, and QR-verified craft provenance. Built by Team Charles Babbage, MIMT Kota.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-screen bg-[#FAF9F6] font-sans text-[#1C1917] antialiased selection:bg-[#FFF7ED] selection:text-[#C2410C]">
        {children}
      </body>
    </html>
  );
}
