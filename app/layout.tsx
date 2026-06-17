import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import FadeObserver from '@/components/FadeObserver';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Shariar Ahmed — Software Engineer',
  description:
    'Shariar Ahmed is a software engineer with over a decade of experience designing and building production systems, backend infrastructure, and full-stack applications.',
  openGraph: {
    title: 'Shariar Ahmed — Software Engineer',
    description: 'Twelve years of building systems that hold up.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="theme-color" content="#0D1117" />
      </head>
      <body>
        {children}
        <FadeObserver />
      </body>
    </html>
  );
}
