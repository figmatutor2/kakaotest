import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Fab } from './Fab';

describe('Fab', () => {
  it('renders with default aria-label', () => {
    render(<Fab />);
    expect(screen.getByRole('button', { name: 'AI assistant' })).toBeInTheDocument();
  });

  it('accepts a custom aria-label', () => {
    render(<Fab aria-label="카카오뱅크 AI" />);
    expect(screen.getByRole('button', { name: '카카오뱅크 AI' })).toBeInTheDocument();
  });

  it('defaults type attribute to "button"', () => {
    render(<Fab />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('reflects state via data-state attribute', () => {
    const { rerender } = render(<Fab state="default" />);
    expect(screen.getByRole('button')).toHaveAttribute('data-state', 'default');
    rerender(<Fab state="active" />);
    expect(screen.getByRole('button')).toHaveAttribute('data-state', 'active');
  });

  it('forwards onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Fab onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('merges className prop with the module class', () => {
    render(<Fab className="extra-class" />);
    const button = screen.getByRole('button');
    expect(button.className).toContain('extra-class');
    expect(button.className.split(' ').filter(Boolean).length).toBeGreaterThan(1);
  });
});
