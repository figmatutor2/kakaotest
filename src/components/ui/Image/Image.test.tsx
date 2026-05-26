import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Image } from './Image';

describe('Image', () => {
  it('renders an <img> with src and alt', () => {
    render(<Image src="/test.png" alt="테스트 이미지" />);
    const img = screen.getByRole('img', { name: '테스트 이미지' });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/test.png');
  });

  it('applies the requested size to width and height', () => {
    render(<Image src="/test.png" alt="" size={64} data-testid="img-wrap" />);
    const wrap = screen.getByTestId('img-wrap');
    expect(wrap).toHaveStyle({ width: '64px', height: '64px' });
  });

  it('applies objectPosition to the inner img', () => {
    render(<Image src="/test.png" alt="저금통" objectPosition="left top" data-testid="img-wrap" />);
    const img = screen.getByRole('img', { name: '저금통' });
    expect(img).toHaveStyle({ objectPosition: 'left top' });
  });

  it('merges className with module class', () => {
    render(<Image src="/test.png" alt="" className="extra" data-testid="img-wrap" />);
    const wrap = screen.getByTestId('img-wrap');
    expect(wrap.className).toContain('extra');
  });
});
