import type { Meta, StoryObj } from '@storybook/react';
import { HomeIndicator } from './HomeIndicator';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=19-5575';

const meta = {
  title: 'UI/Bottom/HomeIndicator',
  component: HomeIndicator,
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof HomeIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
