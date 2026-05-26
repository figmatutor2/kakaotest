import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Thumbnail } from './Thumbnail';

describe('Thumbnail', () => {
  it('renders the default placeholder when variant is default and no children given', () => {
    const { container } = render(<Thumbnail data-testid="thumb" />);
    const thumb = screen.getByTestId('thumb');
    expect(thumb).toBeInTheDocument();
    // No <img> in the default variant
    expect(container.querySelector('img')).toBeNull();
    // SVG placeholder is rendered
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders children instead of placeholder for default variant', () => {
    render(
      <Thumbnail data-testid="thumb">
        <span>custom</span>
      </Thumbnail>,
    );
    expect(screen.getByText('custom')).toBeInTheDocument();
  });

  it('renders an <img> with alt for avatar variant', () => {
    render(<Thumbnail variant="avatar" src="https://example.com/a.png" alt="Avatar" />);
    const img = screen.getByRole('img', { name: 'Avatar' });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'https://example.com/a.png');
  });

  it('renders an <img> for photo variant', () => {
    render(<Thumbnail variant="photo" src="https://example.com/p.png" alt="Photo" />);
    expect(screen.getByRole('img', { name: 'Photo' })).toBeInTheDocument();
  });

  it('applies the requested size to width and height', () => {
    render(<Thumbnail size={48} data-testid="thumb" />);
    const thumb = screen.getByTestId('thumb');
    expect(thumb).toHaveStyle({ width: '48px', height: '48px' });
  });

  it('merges className with module class', () => {
    render(<Thumbnail className="extra" data-testid="thumb" />);
    const thumb = screen.getByTestId('thumb');
    expect(thumb.className).toContain('extra');
    expect(thumb.className.split(' ').filter(Boolean).length).toBeGreaterThan(2);
  });
});
