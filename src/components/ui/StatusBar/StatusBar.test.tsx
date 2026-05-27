import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusBar } from './StatusBar';

describe('StatusBar', () => {
  it('renders the default time when no prop is provided', () => {
    render(<StatusBar />);
    expect(screen.getByText('9:41')).toBeInTheDocument();
  });

  it('renders a custom time label when supplied', () => {
    render(<StatusBar time="14:23" />);
    expect(screen.getByText('14:23')).toBeInTheDocument();
  });

  it('exposes an accessible label for the current time', () => {
    render(<StatusBar time="07:05" />);
    expect(screen.getByLabelText('현재 시각 07:05')).toBeInTheDocument();
  });

  it('does not expose the decorative status icons to assistive tech', () => {
    const { container } = render(<StatusBar />);
    const hiddenGroup = container.querySelector('[aria-hidden="true"]');
    expect(hiddenGroup).not.toBeNull();
  });

  it('forwards extra className to the root element', () => {
    const { container } = render(<StatusBar className="extra" />);
    expect(container.firstChild).toHaveClass('extra');
  });
});
