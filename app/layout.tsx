import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';
import { LanguageProvider } from '@/context/LanguageContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Cabinet Dr Marwa Ouesleti',
  description: 'Cabinet Dr Marwa Ouesleti - Vétérinaire à Tunis - Soins et consultations pour vos animaux de compagnie.',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
       <LanguageProvider>{children}</LanguageProvider>
        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fanimauxd7474back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.12" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" />
        </body>
    </html>
  );
}
