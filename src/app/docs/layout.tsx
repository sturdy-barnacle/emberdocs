import { Header } from '@/components/Header';
import { SearchPalette } from '@/components/SearchPalette';
import './docs.css';

export default function DocsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="docs-layout">
        {children}
      </div>
      <SearchPalette />
    </>
  );
}
