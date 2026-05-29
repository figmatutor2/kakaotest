import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('renders with role="status" and aria-busy by default', () => {
    render(<Skeleton variant="card-lg" />);
    const region = screen.getByRole('status');
    expect(region).toHaveAttribute('aria-busy', 'true');
    expect(region).toHaveAttribute('aria-label', '로딩 중');
  });

  it('applies width/height overrides via inline style', () => {
    render(<Skeleton variant="text" width={120} height={20} data-testid="sk" />);
    const el = screen.getByTestId('sk');
    expect(el.style.width).toBe('120px');
    expect(el.style.height).toBe('20px');
  });

  it('renders category-item with icon and label parts', () => {
    const { container } = render(<Skeleton variant="category-item" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(
      container.querySelectorAll('.shimmer, [class*="shimmer"]').length,
    ).toBeGreaterThanOrEqual(2);
  });
});
