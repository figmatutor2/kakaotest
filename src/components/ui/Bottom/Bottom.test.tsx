import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Bottom } from './Bottom';
import type { TabBarItemConfig } from './TabBar';

const items: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택' },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

describe('Bottom', () => {
  it('renders the BottomNav with all tab items and the Fab', () => {
    render(<Bottom items={items} activeId="home" />);
    expect(screen.getByRole('tab', { name: /홈/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /혜택/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /투자/ })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /전체/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'AI assistant' })).toBeInTheDocument();
  });

  it('renders the Primary navigation landmark', () => {
    render(<Bottom items={items} activeId="home" />);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  });
});
