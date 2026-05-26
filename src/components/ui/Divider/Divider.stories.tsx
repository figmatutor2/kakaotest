import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Divider } from './Divider';

const FIGMA_URL = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5158';

const meta = {
  title: 'UI/Divider',
  component: Divider,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      table: { defaultValue: { summary: 'horizontal' } },
    },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
  decorators: [
    (StoryFn) => (
      <div style={{ width: 'var(--primitive-radius-pill, 320px)', minWidth: 320 }}>
        <StoryFn />
      </div>
    ),
  ],
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders as a separator with horizontal orientation', async () => {
      const separator = canvas.getByRole('separator');
      await expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
    });
  },
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  decorators: [
    (StoryFn) => (
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          height: 80,
          gap: 'var(--spacing-7)',
        }}
      >
        <span>좌</span>
        <StoryFn />
        <span>우</span>
      </div>
    ),
  ],
};

/**
 * Divider가 Card 안에서 사용되는 시각적 예시.
 */
export const InCardExample: Story = {
  args: { orientation: 'horizontal' },
  decorators: [
    (StoryFn) => (
      <div
        style={{
          width: 360,
          padding: 'var(--spacing-8)',
          background: 'var(--color-bg-card-brand)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-7)',
        }}
      >
        <div style={{ color: 'var(--color-text-primary)' }}>위 영역</div>
        <StoryFn />
        <div style={{ color: 'var(--color-text-primary)' }}>아래 영역</div>
      </div>
    ),
  ],
};
