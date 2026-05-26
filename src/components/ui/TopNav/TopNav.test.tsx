import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopNav } from './TopNav';

describe('TopNav', () => {
  it('renders the title text', () => {
    render(<TopNav title="라이언" />);
    expect(screen.getByRole('heading', { name: '라이언' })).toBeInTheDocument();
  });

  it('exposes the banner landmark role', () => {
    render(<TopNav title="라이언" />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders the bell action with default accessible label', () => {
    render(<TopNav title="라이언" />);
    expect(screen.getByRole('button', { name: '알림' })).toBeInTheDocument();
  });

  it('uses a custom bellLabel when provided', () => {
    render(<TopNav title="라이언" bellLabel="알림 보기" />);
    expect(screen.getByRole('button', { name: '알림 보기' })).toBeInTheDocument();
  });

  it('invokes onBellClick when the bell is clicked', () => {
    const handleBellClick = vi.fn();
    render(<TopNav title="라이언" onBellClick={handleBellClick} />);
    fireEvent.click(screen.getByRole('button', { name: '알림' }));
    expect(handleBellClick).toHaveBeenCalledTimes(1);
  });

  it('does not throw when the bell has no onClick handler', () => {
    render(<TopNav title="라이언" />);
    expect(() => fireEvent.click(screen.getByRole('button', { name: '알림' }))).not.toThrow();
  });
});
