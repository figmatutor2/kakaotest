import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { TopNav } from './TopNav';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=19-5725';

const meta = {
  title: 'UI/TopNav',
  component: TopNav,
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  args: {
    title: '라이언',
    hasNotification: true,
    onBellClick: fn(),
  },
} satisfies Meta<typeof TopNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('clicking the bell fires onBellClick', async () => {
      const bellButton = canvas.getByRole('button', { name: '알림' });
      await userEvent.click(bellButton);
      await expect(args.onBellClick).toHaveBeenCalledTimes(1);
    });
  },
};
