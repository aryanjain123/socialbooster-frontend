import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Campaign Tracker',
  description: 'Track and manage your social media marketing campaigns',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        <main style={{ paddingTop: '120px', paddingBottom: '64px', paddingLeft: '24px', paddingRight: '24px', maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto', minHeight: '100vh' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
