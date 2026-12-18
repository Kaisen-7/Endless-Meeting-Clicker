import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakartaSans = Plus_Jakarta_Sans({
  variable: '--font-jakarta-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Endless Meeting Clicker — Simulator Rapat Tanpa Akhir',
  description:
    'Bertahan hidup di rapat online tanpa akhir. Jaga kewarasan, tekan kecurigaan bos, dan kumpulkan poin pencitraan.',
  keywords: ['game', 'clicker', 'rapat online', 'simulator', 'satire kantor'],
  openGraph: {
    title: 'Endless Meeting Clicker — Simulator Rapat Tanpa Akhir',
    description:
      'Pak Bos membuka presentasi 84 slide. Angguk-angguk, ketik "Noted Pak", dan bertahanlah selama mungkin.',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary',
    title: 'Endless Meeting Clicker',
    description:
      'Game satire rapat tanpa akhir: jaga kewarasan, tekan kecurigaan bos, kumpulkan poin pencitraan.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#14151a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakartaSans.variable} ${geistMono.variable} h-full dark antialiased`}
    >
      <body className="min-h-full bg-[#202124] text-[#e8eaed] font-sans selection:bg-[#8ab4f8]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
