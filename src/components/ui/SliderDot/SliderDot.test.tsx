import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SliderDot } from './SliderDot';

describe('SliderDot', () => {
  it('renders a <span> element', () => {
    const { container } = render(<SliderDot data-testid="dot" />);
    const el = container.querySelector('[data-testid="dot"]');
    expect(el).not.toBeNull();
    expect(el?.tagName).toBe('SPAN');
  });

  it('defaults to state="default" with no aria-current and default size 2.5', () => {
    const { container } = render(<SliderDot data-testid="dot" />);
    const el = container.querySelector<HTMLSpanElement>('[data-testid="dot"]')!;
    expect(el.hasAttribute('aria-current')).toBe(false);
    expect(el.getAttribute('data-state')).toBe('default');
    expect(el.style.width).toBe('2.5px');
    expect(el.style.height).toBe('2.5px');
  });

  it('sets aria-current="true" when state="active"', () => {
    const { container } = render(<SliderDot data-testid="dot" state="active" />);
    const el = container.querySelector<HTMLSpanElement>('[data-testid="dot"]')!;
    expect(el.getAttribute('aria-current')).toBe('true');
    expect(el.getAttribute('data-state')).toBe('active');
  });

  it('applies size prop to inline width and height', () => {
    const { container } = render(<SliderDot data-testid="dot" size={12} />);
    const el = container.querySelector<HTMLSpanElement>('[data-testid="dot"]')!;
    expect(el.style.width).toBe('12px');
    expect(el.style.height).toBe('12px');
  });

  it('forwards className and arbitrary HTML attributes', () => {
    const { container } = render(
      <SliderDot data-testid="dot" className="custom-class" title="pagination dot" />,
    );
    const el = container.querySelector<HTMLSpanElement>('[data-testid="dot"]')!;
    expect(el.className).toBe('custom-class');
    expect(el.getAttribute('title')).toBe('pagination dot');
  });

  it('merges user-provided style with internal style (user style overrides)', () => {
    const { container } = render(
      <SliderDot data-testid="dot" size={8} style={{ opacity: 0.5, width: '20px' }} />,
    );
    const el = container.querySelector<HTMLSpanElement>('[data-testid="dot"]')!;
    // user style overrides internal width because spread order places user style last
    expect(el.style.width).toBe('20px');
    expect(el.style.opacity).toBe('0.5');
    // internal style still present for non-overridden properties
    expect(el.style.height).toBe('8px');
    expect(el.style.display).toBe('inline-block');
  });
});
