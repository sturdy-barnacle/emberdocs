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
      <body className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] mt-20 bg-[var(--surface)]">
          <div className="container mx-auto px-4 py-8 text-sm text-[var(--muted)] text-center">
            EmberDocs v0.0.0 • Built with Next.js, TypeScript, and Tailwind CSS
          </div>
        </footer>

        <SearchPalette />
      </body>
    </html>
  );
}
