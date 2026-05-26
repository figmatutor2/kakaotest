import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('renders title and amount', () => {
    render(<Card title="지출 통장" amount="1,500,211원" />);
    expect(screen.getByText('지출 통장')).toBeInTheDocument();
    expect(screen.getByText('1,500,211원')).toBeInTheDocument();
  });

  it('renders the More button by default and fires onMoreClick', () => {
    const onMoreClick = vi.fn();
    render(<Card title="지출 통장" amount="1,500,211원" onMoreClick={onMoreClick} />);
    const moreBtn = screen.getByRole('button', { name: '더보기' });
    fireEvent.click(moreBtn);
    expect(onMoreClick).toHaveBeenCalledTimes(1);
  });

  it('hides More button when showMore is false', () => {
    render(<Card title="지출 통장" amount="1,500,211원" showMore={false} />);
    expect(screen.queryByRole('button', { name: '더보기' })).not.toBeInTheDocument();
  });

  it('renders actions in lg variant', () => {
    const onClick = vi.fn();
    render(
      <Card
        title="지출 통장"
        amount="1,500,211원"
        actions={[{ label: '카드신청', onClick }, { label: '이체' }]}
      />,
    );
    expect(screen.getByRole('button', { name: '카드신청' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '이체' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '카드신청' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does NOT render actions in sm variant', () => {
    render(
      <Card
        variant="sm"
        title="지출 통장"
        amount="1,500,211원"
        actions={[{ label: '카드신청' }]}
      />,
    );
    expect(screen.queryByRole('button', { name: '카드신청' })).not.toBeInTheDocument();
  });

  it('renders bottom rows in lg variant', () => {
    render(
      <Card
        title="지출 통장"
        amount="1,500,211원"
        bottomRows={[
          { label: '세이프박스', value: '130,437원' },
          { label: '저금통', value: '0원' },
        ]}
      />,
    );
    expect(screen.getByText('세이프박스')).toBeInTheDocument();
    expect(screen.getByText('130,437원')).toBeInTheDocument();
    expect(screen.getByText('저금통')).toBeInTheDocument();
  });

  it('does NOT render bottom rows in sm variant', () => {
    render(
      <Card
        variant="sm"
        title="지출 통장"
        amount="1,500,211원"
        bottomRows={[{ label: '세이프박스', value: '130,437원' }]}
      />,
    );
    expect(screen.queryByText('세이프박스')).not.toBeInTheDocument();
  });

  it('renders divider when there are bottom rows in lg', () => {
    render(
      <Card
        title="지출 통장"
        amount="1,500,211원"
        bottomRows={[{ label: '세이프박스', value: '130,437원' }]}
      />,
    );
    expect(screen.getByRole('separator')).toBeInTheDocument();
  });

  it('does NOT render divider when no bottom rows', () => {
    render(<Card title="지출 통장" amount="1,500,211원" />);
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it('hides star icon when showTitleStar is false', () => {
    render(<Card title="지출 통장" amount="1,500,211원" showTitleStar={false} />);
    expect(screen.queryByRole('img', { name: '즐겨찾기' })).not.toBeInTheDocument();
  });
});
