import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Slider } from './Slider';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=38-318';

const meta = {
  title: 'UI/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  args: {
    size: 8,
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstActive: Story = {
  args: { count: 3, activeIndex: 0 },
};

export const SecondActive: Story = {
  args: { count: 3, activeIndex: 1 },
  render: (args) => <Slider {...args} data-testid="slider" />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByTestId('slider');
    const dots = slider.querySelectorAll('[data-state]');

    await step('renders exactly three dots', async () => {
      await expect(dots.length).toBe(3);
    });

    await step('exactly one dot is active with aria-current="true"', async () => {
      const active = slider.querySelectorAll('[aria-current="true"]');
      await expect(active.length).toBe(1);
    });

    await step('the second dot (index 1) is the active one', async () => {
      await expect(dots[1].getAttribute('aria-current')).toBe('true');
      await expect(dots[0].hasAttribute('aria-current')).toBe(false);
      await expect(dots[2].hasAttribute('aria-current')).toBe(false);
    });
  },
};

export const ThirdActive: Story = {
  args: { count: 3, activeIndex: 2 },
};

export const FigmaLiteralSize: Story = {
  args: { count: 3, activeIndex: 1, size: 2.5 },
};

export const FiveDots: Story = {
  args: { count: 5, activeIndex: 2 },
};
