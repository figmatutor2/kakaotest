import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeIndicator } from './HomeIndicator';

describe('HomeIndicator', () => {
  it('renders a decorative element marked aria-hidden', () => {
    const { container } = render(<HomeIndicator data-testid="home-indicator" />);
    const root = container.querySelector('[data-testid="home-indicator"]');
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute('aria-hidden', 'true');
  });

  it('forwards className to the root element', () => {
    const { container } = render(<HomeIndicator className="extra" data-testid="hi" />);
    const root = container.querySelector('[data-testid="hi"]');
    expect(root?.className).toContain('extra');
  });
});
