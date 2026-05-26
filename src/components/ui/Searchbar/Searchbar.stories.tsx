import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { Searchbar } from './Searchbar';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=19-5449';

const meta = {
  title: 'UI/Searchbar',
  component: Searchbar,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  args: { label: 'Label', onClick: fn() },
} satisfies Meta<typeof Searchbar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default — the only Searchbar variant in the design. Renders the kakaobank-ai
 * icon with the brand gradient and a label.
 */
export const Default: Story = {
  args: { label: '카카오뱅크 AI' },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: /카카오뱅크 AI/ });
    await step('renders the kakaobank-ai brand gradient icon and is clickable', async () => {
      const gradient = canvasElement.querySelector('linearGradient#kakaobank-ai-gradient');
      await expect(gradient).not.toBeNull();
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });
  },
};
