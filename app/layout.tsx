import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mahmoud Mohamed Ibrahim - Software Engineer',
  description:
    'Software engineer in Cairo building production web apps with React, Next.js and Python. Projects, experience and contact.',
  openGraph: {
    title: 'Mahmoud Mohamed Ibrahim - Software Engineer',
    description:
      'Software engineer in Cairo building production web apps with React, Next.js and Python.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
