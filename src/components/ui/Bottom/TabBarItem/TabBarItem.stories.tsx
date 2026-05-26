import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { TabBarItem } from './TabBarItem';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=33-260';

const meta = {
  title: 'UI/TabBarItem',
  component: TabBarItem,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  args: { icon: 'home', label: '홈', onClick: fn() },
} satisfies Meta<typeof TabBarItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { state: 'default' },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByRole('tab', { name: /홈/ });
    await step('renders and forwards click', async () => {
      await userEvent.click(tab);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });
  },
};

export const Active: Story = {
  args: { state: 'active' },
};

export const WithNotification: Story = {
  args: { icon: 'benefit', label: '혜택', state: 'default', hasNotification: true },
};

export const InvestDefault: Story = {
  args: { icon: 'invest', label: '투자', state: 'default' },
};

export const InvestActive: Story = {
  args: { icon: 'invest', label: '투자', state: 'active' },
};

export const AllDefault: Story = {
  args: { icon: 'hamburger', label: '전체', state: 'default' },
};

export const AllActive: Story = {
  args: { icon: 'hamburger', label: '전체', state: 'active' },
};
