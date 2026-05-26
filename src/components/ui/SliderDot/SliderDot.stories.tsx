import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { SliderDot } from './SliderDot';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=38-290';

const meta = {
  title: 'UI/SliderDot',
  component: SliderDot,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SliderDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { state: 'default', size: 8 },
};

export const Active: Story = {
  args: { state: 'active', size: 8 },
};

export const Group: Story = {
  render: () => (
    <div
      style={{ display: 'flex', gap: 'var(--spacing-1)', alignItems: 'center' }}
      data-testid="slider-dot-group"
    >
      <SliderDot state="default" size={8} />
      <SliderDot state="active" size={8} />
      <SliderDot state="default" size={8} />
      <SliderDot state="default" size={8} />
      <SliderDot state="default" size={8} />
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByTestId('slider-dot-group');
    const dots = group.querySelectorAll('span');
    await step('renders exactly five dots', async () => {
      await expect(dots.length).toBe(5);
    });
    await step('exactly one dot is active', async () => {
      const active = group.querySelectorAll('[aria-current="true"]');
      await expect(active.length).toBe(1);
    });
    await step('other dots have no aria-current', async () => {
      const inactive = Array.from(dots).filter((d) => !d.hasAttribute('aria-current'));
      await expect(inactive.length).toBe(4);
    });
  },
};

export const Sizes: Story = {
  render: () => {
    const sizes = [2.5, 6, 8, 12, 16];
    return (
      <div
        style={{
          display: 'flex',
          gap: 'var(--spacing-4)',
          alignItems: 'center',
        }}
      >
        {sizes.map((s) => (
          <div
            key={s}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'var(--spacing-1)',
            }}
          >
            <SliderDot state="active" size={s} />
            <span
              style={{
                fontFamily: 'var(--font-family-sans)',
                fontSize: 'var(--text-caption)',
                color: 'var(--color-text-secondary)',
              }}
            >
              {s}
            </span>
          </div>
        ))}
      </div>
    );
  },
};
