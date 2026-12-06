import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.scss';

export const metadata: Metadata = {
  title: '04 · Christmas tree',
  description: 'A Christmas tree that builds itself and lights up. Made for 9:16 video.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
