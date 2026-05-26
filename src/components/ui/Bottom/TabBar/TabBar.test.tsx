import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TabBar, type TabBarItemConfig } from './TabBar';

const items: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

describe('TabBar', () => {
  it('renders all items as tabs', () => {
    render(<TabBar items={items} activeId="home" />);
    expect(screen.getAllByRole('tab')).toHaveLength(4);
    expect(screen.getByRole('tab', { name: /홈/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /혜택/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /투자/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /전체/ })).toBeInTheDocument();
  });

  it('exposes the tablist role on the container', () => {
    render(<TabBar items={items} activeId="home" />);
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });

  it('marks only the active tab as selected', () => {
    render(<TabBar items={items} activeId="benefit" />);
    expect(screen.getByRole('tab', { name: /홈/ })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tab', { name: /혜택/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: /투자/ })).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tab', { name: /전체/ })).toHaveAttribute('aria-selected', 'false');
  });

  it('calls onChange with the clicked tab id', () => {
    const handleChange = vi.fn();
    render(<TabBar items={items} activeId="home" onChange={handleChange} />);
    fireEvent.click(screen.getByRole('tab', { name: /투자/ }));
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith('invest');
  });

  it('does not throw when onChange is omitted', () => {
    render(<TabBar items={items} activeId="home" />);
    expect(() => fireEvent.click(screen.getByRole('tab', { name: /투자/ }))).not.toThrow();
  });
});
