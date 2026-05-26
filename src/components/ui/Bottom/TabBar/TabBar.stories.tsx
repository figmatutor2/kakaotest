import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { TabBar, type TabBarItemConfig } from './TabBar';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=33-260';

const items: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

const meta = {
  title: 'UI/TabBar',
  component: TabBar,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  args: { items, onChange: fn() },
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { activeId: 'home' },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('clicking a non-active tab fires onChange with its id', async () => {
      const benefitTab = canvas.getByRole('tab', { name: /혜택/ });
      await userEvent.click(benefitTab);
      await expect(args.onChange).toHaveBeenCalledWith('benefit');
    });
  },
};

export const BenefitActive: Story = {
  args: { activeId: 'benefit' },
};

export const InvestActive: Story = {
  args: { activeId: 'invest' },
};

export const AllActive: Story = {
  args: { activeId: 'all' },
};
