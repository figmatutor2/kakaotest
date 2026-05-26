import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BannerImage } from './BannerImage';

const BANNER_IMAGE_SRC = '/images/showcase/banner-search.png';

describe('BannerImage', () => {
  it('renders an <img> pointing at the exported banner asset', () => {
    render(<BannerImage data-testid="banner-image" />);
    const wrap = screen.getByTestId('banner-image');
    const img = wrap.querySelector('img');
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute('src', BANNER_IMAGE_SRC);
  });

  it('defaults alt to an empty string (decorative)', () => {
    render(<BannerImage data-testid="banner-image" />);
    const img = screen.getByTestId('banner-image').querySelector('img');
    expect(img).toHaveAttribute('alt', '');
  });

  it('forwards the alt prop when provided', () => {
    render(<BannerImage alt="검색 일러스트" data-testid="banner-image" />);
    const img = screen.getByRole('img', { name: '검색 일러스트' });
    expect(img).toBeInTheDocument();
  });

  it('merges className with the module class', () => {
    render(<BannerImage className="extra" data-testid="banner-image" />);
    const wrap = screen.getByTestId('banner-image');
    expect(wrap.className).toContain('extra');
  });
});
