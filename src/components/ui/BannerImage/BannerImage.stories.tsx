import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { BannerImage } from './BannerImage';

const FIGMA_URL = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=172-695';

const BANNER_IMAGE_SRC = '/images/showcase/banner-search.png';

const meta = {
  title: 'UI/BannerImage',
  component: BannerImage,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BannerImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders the decorative banner illustration', async () => {
      const img = canvas.getByRole('presentation', { hidden: true });
      await expect(img).toBeInTheDocument();
      await expect(img).toHaveAttribute('src', BANNER_IMAGE_SRC);
    });
  },
};
