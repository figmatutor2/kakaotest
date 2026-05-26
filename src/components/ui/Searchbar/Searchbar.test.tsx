import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Searchbar } from './Searchbar';

describe('Searchbar', () => {
  it('renders the label as a button', () => {
    render(<Searchbar label="검색" />);
    expect(screen.getByRole('button', { name: /검색/ })).toBeInTheDocument();
  });

  it('defaults type attribute to "button"', () => {
    render(<Searchbar label="Label" />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('renders the kakaobank-ai icon with the brand gradient by default', () => {
    const { container } = render(<Searchbar label="Label" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
    // `state="color"` for kakaobank-ai defines a linearGradient with this id.
    expect(container.querySelector('linearGradient#kakaobank-ai-gradient')).toBeInTheDocument();
  });

  it('applies the brand gradient fill to the icon path', () => {
    const { container } = render(<Searchbar label="Label" />);
    const path = container.querySelector('svg path');
    expect(path).toHaveAttribute('fill', 'url(#kakaobank-ai-gradient)');
  });

  it('forwards onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Searchbar label="Click me" onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button', { name: /Click me/ }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire onClick when disabled', () => {
    const handleClick = vi.fn();
    render(<Searchbar label="Disabled" disabled onClick={handleClick} />);
    const button = screen.getByRole('button', { name: /Disabled/ });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('merges className prop with the module class', () => {
    render(<Searchbar label="Label" className="extra-class" />);
    const button = screen.getByRole('button', { name: /Label/ });
    expect(button.className).toContain('extra-class');
    expect(button.className.split(' ').filter(Boolean).length).toBeGreaterThan(1);
  });
});
