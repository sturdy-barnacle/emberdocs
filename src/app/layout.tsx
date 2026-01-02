import './globals.css';
import type { Metadata } from 'next/types';
import { EMBERDOCS_PRODUCT_NAME, EMBERDOCS_COMPANY_NAME, EMBERDOCS_THEME } from '@/lib/config';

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
    <html lang="en" data-theme={theme}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
