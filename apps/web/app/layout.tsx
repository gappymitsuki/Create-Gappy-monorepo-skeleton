import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Gappy - AI-Powered Gap-Time Activities for Travelers in Japan',
  description:
    'Discover the perfect things to do during your gap time in Japan. AI-powered recommendations for short, memorable experiences.',
  keywords: 'Japan, travel, activities, gap time, AI, tourism, experiences',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
