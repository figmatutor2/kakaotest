import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';

describe('Icon', () => {
  it('renders an <svg> for name="home"', () => {
    const { container } = render(<Icon name="home" />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg?.tagName.toLowerCase()).toBe('svg');
  });

  it('defaults to native size for the given icon', () => {
    const { container } = render(<Icon name="home" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '24');
    expect(svg).toHaveAttribute('height', '24');
  });

  it('defaults to state="default" (does not throw with no state prop)', () => {
    const { container } = render(<Icon name="home" />);
    // Default state of home is the stroke-based outlined version
    const strokePath = container.querySelector('path[stroke="currentColor"]');
    expect(strokePath).toBeInTheDocument();
  });

  it('sets width/height from size prop', () => {
    const { container } = render(<Icon name="home" size={32} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('width', '32');
    expect(svg).toHaveAttribute('height', '32');
  });

  it('preserves aspect ratio when sizing the non-square "more" icon', () => {
    const { container } = render(<Icon name="more" size={40} />);
    const svg = container.querySelector('svg');
    // more native is 20x8 → at size=40 (width), height becomes 16
    expect(svg).toHaveAttribute('width', '40');
    expect(svg).toHaveAttribute('height', '16');
  });

  it('renders the notification dot for bell when hasNotification is true', () => {
    const { container } = render(<Icon name="bell" hasNotification />);
    const dot = container.querySelector('circle[fill="var(--color-icon-danger)"]');
    expect(dot).toBeInTheDocument();
  });

  it('does not render the notification dot for bell when hasNotification is false', () => {
    const { container } = render(<Icon name="bell" />);
    const dot = container.querySelector('circle[fill="var(--color-icon-danger)"]');
    expect(dot).not.toBeInTheDocument();
  });

  it('does not render the notification dot for non-bell icons even if hasNotification is true', () => {
    const { container } = render(<Icon name="home" hasNotification />);
    // The benefit icon has a decorative circle with icon-danger, but home does not
    const dot = container.querySelector('circle[fill="var(--color-icon-danger)"]');
    expect(dot).not.toBeInTheDocument();
  });

  it('falls back to default state when state="color" is passed to a non-kakaobank-ai icon', () => {
    const { container: colorContainer } = render(<Icon name="home" state="color" />);
    const { container: defaultContainer } = render(<Icon name="home" state="default" />);
    // Both should render the same default outlined path
    expect(colorContainer.querySelector('path[stroke="currentColor"]')).toBeInTheDocument();
    expect(colorContainer.innerHTML).toBe(defaultContainer.innerHTML);
  });

  it('renders the gradient definition only for kakaobank-ai with state="color"', () => {
    const { container } = render(<Icon name="kakaobank-ai" state="color" />);
    const gradient = container.querySelector('linearGradient#kakaobank-ai-gradient');
    expect(gradient).toBeInTheDocument();
  });

  it('exposes title as <title> and aria-label, and uses role="img"', () => {
    const { container, getByRole } = render(<Icon name="home" title="홈" />);
    const svg = getByRole('img', { name: '홈' });
    expect(svg).toHaveAttribute('aria-label', '홈');
    const titleEl = container.querySelector('title');
    expect(titleEl?.textContent).toBe('홈');
  });

  it('marks the svg as aria-hidden when no title is provided', () => {
    const { container } = render(<Icon name="home" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
  });

  it('applies the color prop via inline style for currentColor inheritance', () => {
    const { container } = render(<Icon name="home" color="red" />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('style')).toContain('color: red');
  });
});
