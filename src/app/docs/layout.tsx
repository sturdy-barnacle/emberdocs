import { Header } from '@/components/Header';
import { SearchPalette } from '@/components/SearchPalette';

export default function DocsLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <SearchPalette />
    </>
  );
}
