import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Endless Meeting Clicker — Simulator Rapat Tanpa Akhir',
  description:
    'Bertahan hidup di rapat online tanpa akhir. Jaga kewarasan, tekan kecurigaan bos, dan kumpulkan poin pencitraan.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased`}
    >
      <body className="min-h-full bg-[#202124] text-[#e8eaed] font-sans selection:bg-[#8ab4f8]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
