import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { StatusBar } from './StatusBar';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=19-4637';

const meta = {
  title: 'UI/StatusBar',
  component: StatusBar,
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '393px' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  args: {
    time: '9:41',
  },
} satisfies Meta<typeof StatusBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders the supplied time label', async () => {
      await expect(canvas.getByText('9:41')).toBeInTheDocument();
    });
  },
};

export const CustomTime: Story = {
  args: {
    time: '14:23',
  },
};
