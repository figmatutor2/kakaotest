import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BottomNav } from './BottomNav';
import type { TabBarItemConfig } from '../TabBar';

const items: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

describe('BottomNav', () => {
  it('renders all tab items and the Fab', () => {
    render(<BottomNav items={items} activeId="home" />);
    expect(screen.getByRole('tab', { name: /홈/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /혜택/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /투자/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /전체/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'AI assistant' })).toBeInTheDocument();
  });

  it('marks the active tab with aria-selected="true"', () => {
    render(<BottomNav items={items} activeId="benefit" />);
    expect(screen.getByRole('tab', { name: /혜택/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: /홈/ })).toHaveAttribute('aria-selected', 'false');
  });

  it('fires onChange with tab id when a tab is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<BottomNav items={items} activeId="home" onChange={onChange} />);
    await user.click(screen.getByRole('tab', { name: /투자/ }));
    expect(onChange).toHaveBeenCalledWith('invest');
  });

  it('fires onFabClick when the Fab is clicked', async () => {
    const user = userEvent.setup();
    const onFabClick = vi.fn();
    render(<BottomNav items={items} activeId="home" onFabClick={onFabClick} />);
    await user.click(screen.getByRole('button', { name: 'AI assistant' }));
    expect(onFabClick).toHaveBeenCalledTimes(1);
  });

  it('uses a custom Fab label when fabLabel is provided', () => {
    render(<BottomNav items={items} activeId="home" fabLabel="Open chat" />);
    expect(screen.getByRole('button', { name: 'Open chat' })).toBeInTheDocument();
  });

  it('has a Primary nav landmark', () => {
    render(<BottomNav items={items} activeId="home" />);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  });
});
