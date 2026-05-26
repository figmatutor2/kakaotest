import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Slider } from './Slider';

describe('Slider', () => {
  it('renders `count` dots', () => {
    const { container } = render(<Slider count={3} />);
    const dots = container.querySelectorAll('[data-state]');
    expect(dots.length).toBe(3);
  });

  it('marks the dot at activeIndex with aria-current="true" and others without', () => {
    const { container } = render(<Slider count={4} activeIndex={2} />);
    const dots = container.querySelectorAll('[data-state]');
    expect(dots.length).toBe(4);
    expect(dots[0].hasAttribute('aria-current')).toBe(false);
    expect(dots[1].hasAttribute('aria-current')).toBe(false);
    expect(dots[2].getAttribute('aria-current')).toBe('true');
    expect(dots[3].hasAttribute('aria-current')).toBe(false);
  });

  it('clamps activeIndex >= count to the last dot', () => {
    const { container } = render(<Slider count={3} activeIndex={99} />);
    const dots = container.querySelectorAll('[data-state]');
    expect(dots[2].getAttribute('aria-current')).toBe('true');
    expect(dots[0].hasAttribute('aria-current')).toBe(false);
    expect(dots[1].hasAttribute('aria-current')).toBe(false);
  });

  it('clamps activeIndex < 0 to the first dot', () => {
    const { container } = render(<Slider count={3} activeIndex={-5} />);
    const dots = container.querySelectorAll('[data-state]');
    expect(dots[0].getAttribute('aria-current')).toBe('true');
    expect(dots[1].hasAttribute('aria-current')).toBe(false);
    expect(dots[2].hasAttribute('aria-current')).toBe(false);
  });

  it('renders an empty container when count={0} without crashing', () => {
    const { container } = render(<Slider count={0} data-testid="slider" />);
    const wrapper = container.querySelector('[data-testid="slider"]')!;
    expect(wrapper).not.toBeNull();
    expect(wrapper.querySelectorAll('[data-state]').length).toBe(0);
  });

  it('applies gap prop to the wrapper inline style', () => {
    const { container } = render(<Slider count={2} gap={12} data-testid="slider" />);
    const wrapper = container.querySelector<HTMLDivElement>('[data-testid="slider"]')!;
    expect(wrapper.style.gap).toBe('12px');
  });

  it('lets aria-label prop override the default', () => {
    const { container } = render(
      <Slider count={2} aria-label="Custom indicator" data-testid="slider" />,
    );
    const wrapper = container.querySelector('[data-testid="slider"]')!;
    expect(wrapper.getAttribute('aria-label')).toBe('Custom indicator');
  });

  it('forwards data-testid and className to the wrapper', () => {
    const { container } = render(
      <Slider count={2} className="custom-class" data-testid="slider" />,
    );
    const wrapper = container.querySelector<HTMLDivElement>('[data-testid="slider"]')!;
    expect(wrapper).not.toBeNull();
    expect(wrapper.className).toBe('custom-class');
  });
});
