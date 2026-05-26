import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Banner } from './Banner';

describe('Banner', () => {
  const baseProps = {
    caption: '종소세 신고하기 기간이에요!',
    title: '종소세 신고부터 계산까지 한번에',
  };

  it('renders caption and title', () => {
    render(<Banner {...baseProps} />);
    expect(screen.getByText(baseProps.caption)).toBeInTheDocument();
    expect(screen.getByText(baseProps.title)).toBeInTheDocument();
  });

  it('renders the slider with default total (3 dots) and active first dot', () => {
    render(<Banner {...baseProps} />);
    const slider = screen.getByRole('group', { name: '배너 슬라이드' });
    expect(slider).toBeInTheDocument();
    const dots = slider.querySelectorAll('[data-state]');
    expect(dots).toHaveLength(3);
    expect(dots[0]).toHaveAttribute('data-state', 'active');
    expect(dots[1]).toHaveAttribute('data-state', 'default');
    expect(dots[2]).toHaveAttribute('data-state', 'default');
  });

  it('moves the active dot when currentIndex changes', () => {
    render(<Banner {...baseProps} currentIndex={2} total={3} />);
    const slider = screen.getByRole('group', { name: '배너 슬라이드' });
    const dots = slider.querySelectorAll('[data-state]');
    expect(dots[0]).toHaveAttribute('data-state', 'default');
    expect(dots[2]).toHaveAttribute('data-state', 'active');
  });

  it('hides the slider when total is 0', () => {
    render(<Banner {...baseProps} total={0} />);
    expect(screen.queryByRole('group', { name: '배너 슬라이드' })).not.toBeInTheDocument();
  });

  it('calls onClick when the banner is clicked', () => {
    const onClick = vi.fn();
    render(<Banner {...baseProps} onClick={onClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not have a button role when onClick is not provided', () => {
    render(<Banner {...baseProps} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders a custom illustration when provided', () => {
    render(
      <Banner
        {...baseProps}
        illustration={<svg data-testid="custom-illust" width={55} height={98} />}
      />,
    );
    expect(screen.getByTestId('custom-illust')).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: '배너 일러스트레이션' })).not.toBeInTheDocument();
  });

  it('renders the placeholder illustration when none is provided', () => {
    render(<Banner {...baseProps} />);
    expect(screen.getByRole('img', { name: '배너 일러스트레이션' })).toBeInTheDocument();
  });
});
