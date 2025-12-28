import { render, screen } from '@testing-library/react';

describe('HomePage', () => {
  const originalShowLanding = process.env.EMBERDOCS_SHOW_LANDING;

  beforeEach(() => {
    jest.resetModules();
    process.env.EMBERDOCS_SHOW_LANDING = 'true';
  });

  afterEach(() => {
    if (originalShowLanding === undefined) {
      delete process.env.EMBERDOCS_SHOW_LANDING;
    } else {
      process.env.EMBERDOCS_SHOW_LANDING = originalShowLanding;
    }
  });

  it('renders headline and features', () => {
    const HomePage = require('@/app/page').default;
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
