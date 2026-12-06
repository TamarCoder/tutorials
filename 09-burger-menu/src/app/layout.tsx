import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.scss';

export const metadata: Metadata = {
  title: '09 · Burger menu',
  description: 'A burger button that turns into an X and opens a full-screen menu. Made for 9:16 video.',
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
