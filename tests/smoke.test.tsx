import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

describe('HomePage', () => {
  it('renders headline and features', () => {
    render(<HomePage />);
    // Check for h1 heading with "Build docs" text
    const h1Headings = screen.getAllByRole('heading', { level: 1 });
    expect(h1Headings.some(h => h.textContent?.includes('Build docs'))).toBe(true);
    // Check for h2 heading (Built for developers section)
    const h2Headings = screen.getAllByRole('heading', { level: 2 });
    expect(h2Headings.some(h => h.textContent?.includes('Built for developers'))).toBe(true);
    // Check for tech stack items (h4 headings in tech cards)
    const techHeadings = screen.getAllByRole('heading', { level: 4 });
    expect(techHeadings.length).toBeGreaterThanOrEqual(4);
  });
});
