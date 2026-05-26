import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { Category, CategoryItem } from './Category';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=38-278';

const meta = {
  title: 'UI/Category',
  component: Category,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Category>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <CategoryItem icon="id-card" label="모바일신분증" onClick={fn()} />
        <CategoryItem label="내 계좌" onClick={fn()} />
        <CategoryItem label="해외여행 예약" onClick={fn()} />
      </>
    ),
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const idCardItem = canvas.getByRole('button', { name: /모바일신분증/ });
    await step('renders all items and item is clickable', async () => {
      await expect(canvas.getByRole('button', { name: /내 계좌/ })).toBeInTheDocument();
      await expect(canvas.getByRole('button', { name: /해외여행 예약/ })).toBeInTheDocument();
      await userEvent.click(idCardItem);
    });
  },
};

export const SingleItemWithIcon: Story = {
  args: {
    children: <CategoryItem icon="id-card" label="Label" />,
  },
};

export const SingleItemWithoutIcon: Story = {
  args: {
    children: <CategoryItem label="Label" />,
  },
};

export const Disabled: Story = {
  args: {
    children: (
      <>
        <CategoryItem icon="id-card" label="모바일신분증" disabled />
        <CategoryItem label="내 계좌" disabled />
      </>
    ),
  },
};

export const ManyItems: Story = {
  args: {
    children: (
      <>
        <CategoryItem icon="id-card" label="모바일신분증" />
        <CategoryItem label="내 계좌" />
        <CategoryItem label="해외여행 예약" />
        <CategoryItem label="저축" />
        <CategoryItem label="투자" />
      </>
    ),
  },
};
