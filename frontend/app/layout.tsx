import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Instrument_Serif, Manrope } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/app/globals.css';
import { BootstrapClient } from '@/components/BootstrapClient';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans'
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'SkyLedger Weather',
  description: 'A weather dashboard built with Next.js, Tailwind CSS, Bootstrap, and an Express API.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${instrumentSerif.variable} antialiased`}>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
