import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.scss';

export const metadata: Metadata = {
  title: '08 · Arc menu',
  description: 'A round button that opens five icons in an arc. Made for 9:16 video.',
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
