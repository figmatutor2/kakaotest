import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TabBarItem } from './TabBarItem';

describe('TabBarItem', () => {
  it('renders the label and is rendered as a tab', () => {
    render(<TabBarItem icon="home" label="홈" />);
    const tab = screen.getByRole('tab', { name: /홈/ });
    expect(tab).toBeInTheDocument();
  });

  it('reflects active state via aria-selected and data-state', () => {
    const { rerender } = render(<TabBarItem icon="home" label="홈" state="default" />);
    const tab = screen.getByRole('tab');
    expect(tab).toHaveAttribute('aria-selected', 'false');
    expect(tab).toHaveAttribute('data-state', 'default');

    rerender(<TabBarItem icon="home" label="홈" state="active" />);
    expect(screen.getByRole('tab')).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab')).toHaveAttribute('data-state', 'active');
  });

  it('renders the notification dot only when hasNotification is true', () => {
    // The dot is a <span aria-hidden="true"> sibling of the inline SVG icon.
    const { container, rerender } = render(
      <TabBarItem icon="benefit" label="혜택" hasNotification={false} />,
    );
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(0);

    rerender(<TabBarItem icon="benefit" label="혜택" hasNotification />);
    expect(container.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(1);
  });

  it('defaults type attribute to "button"', () => {
    render(<TabBarItem icon="home" label="홈" />);
    expect(screen.getByRole('tab')).toHaveAttribute('type', 'button');
  });

  it('forwards onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<TabBarItem icon="home" label="홈" onClick={handleClick} />);
    fireEvent.click(screen.getByRole('tab'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
