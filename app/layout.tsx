import type { Metadata } from 'next';
import { Inter, Cairo } from 'next/font/google';
import { getSiteUrl } from '@/lib/company';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'AL-GAMEL | Egyptian Agricultural Exports',
  description:
    'AL-GAMEL is an Egyptian agricultural export company supplying fresh fruits and vegetables to international importers.',
  keywords: [
    'AL-GAMEL',
    'آل جميل',
    'تصدير المنتجات الزراعية',
    'تصدير فواكه وخضروات مصرية',
    'Egyptian agricultural exports',
    'Egyptian Valencia oranges export',
    'Egyptian mangoes export',
    'Egyptian potatoes export',
    'экспорт сельхозпродукции из Египта',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cairo.variable}`}>
      <body className="min-h-screen bg-[#F5F3EC] text-[#252B27] font-inter">{children}</body>
    </html>
  );
}
