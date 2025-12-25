import './globals.css';
import type { Metadata } from 'next/types';
import { Header } from '@/components/Header';
import { SearchPalette } from '@/components/SearchPalette';

export const metadata: Metadata = {
  title: 'EmberDocs',
  description: 'Modern documentation framework with Git-native versioning and instant search.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex flex-col min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] py-15 text-center">
          <div className="max-w-[1280px] mx-auto px-8">
            <p className="text-[var(--text-secondary)]">EmberDocs - Free self-hosted documentation framework</p>
          </div>
        </footer>

        <SearchPalette />
      </body>
    </html>
  );
}
