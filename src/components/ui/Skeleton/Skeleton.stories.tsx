import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'UI/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: '361px',
          padding: 'var(--spacing-7)',
          boxSizing: 'border-box',
          background: 'var(--color-bg-default)',
        }}
      >
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['card-lg', 'card-sm', 'banner', 'category-item', 'text'],
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CardLg: Story = {
  args: { variant: 'card-lg' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = await canvas.findByRole('status');
    await expect(region).toHaveAttribute('aria-busy', 'true');
  },
};

export const CardSm: Story = {
  args: { variant: 'card-sm' },
};

export const Banner: Story = {
  args: { variant: 'banner' },
};

export const CategoryItem: Story = {
  args: { variant: 'category-item' },
};

export const Text: Story = {
  args: { variant: 'text', width: 120 },
};
