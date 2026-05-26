import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Category, CategoryItem } from './Category';

describe('CategoryItem', () => {
  it('renders its label', () => {
    render(<CategoryItem label="모바일신분증" />);
    expect(screen.getByRole('button', { name: '모바일신분증' })).toBeInTheDocument();
  });

  it('renders without an icon when icon prop is omitted', () => {
    const { container } = render(<CategoryItem label="내 계좌" />);
    expect(container.querySelector('svg')).toBeNull();
  });

  it('renders an icon when icon prop is provided', () => {
    const { container } = render(<CategoryItem icon="id-card" label="모바일신분증" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('defaults type attribute to "button"', () => {
    render(<CategoryItem label="Label" />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('forwards onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<CategoryItem label="Click" onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button', { name: 'Click' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', () => {
    const handleClick = vi.fn();
    render(<CategoryItem label="Disabled" disabled onClick={handleClick} />);
    const button = screen.getByRole('button', { name: 'Disabled' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });
});

describe('Category', () => {
  it('renders its children', () => {
    render(
      <Category>
        <CategoryItem label="A" />
        <CategoryItem label="B" />
      </Category>,
    );
    expect(screen.getByRole('button', { name: 'A' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'B' })).toBeInTheDocument();
  });

  it('merges className prop with the module class', () => {
    const { container } = render(
      <Category className="extra-class">
        <CategoryItem label="A" />
      </Category>,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('extra-class');
    expect(wrapper.className.split(' ').filter(Boolean).length).toBeGreaterThan(1);
  });
});
