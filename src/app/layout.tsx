import './globals.css';
import type { Metadata } from 'next/types';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { EMBERDOCS_PRODUCT_NAME, EMBERDOCS_COMPANY_NAME, EMBERDOCS_THEME } from '@/lib/config';

// Downloaded at build time and served from our own domain, so visitors never contact Google
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const productName = EMBERDOCS_PRODUCT_NAME;
const companyName = EMBERDOCS_COMPANY_NAME;
const siteTitle = companyName 
  ? `${productName} - ${companyName} Documentation`
  : `${productName} - Build docs that developers actually use`;

export const metadata: Metadata = {
  title: siteTitle,
  description: companyName
    ? `Documentation for ${productName} by ${companyName}`
    : 'Zero-config documentation framework for indie developers. Beautiful, fast, and maintainable.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  // Set theme based on environment variable (defaults to 'dark')
  const theme = EMBERDOCS_THEME === 'light' ? 'light' : EMBERDOCS_THEME === 'monochrome' ? 'monochrome' : 'dark';
  
  return (
    <html
      lang="en"
      data-theme={theme}
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
