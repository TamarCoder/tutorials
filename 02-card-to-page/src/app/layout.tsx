import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.scss';

export const metadata: Metadata = {
  title: '02 · Card to page',
  description: 'A card that grows into a full page with the View Transitions API. Made for 9:16 video.',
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
