import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Image } from './Image';

const FIGMA_URL = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=38-275';

const meta = {
  title: 'UI/Image',
  component: Image,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'number', min: 16, max: 128, step: 4 },
      table: { defaultValue: { summary: '32' } },
    },
    objectPosition: {
      control: 'text',
      table: { defaultValue: { summary: 'center' } },
    },
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE_BEAR = '/images/showcase/image-savings-bear.png';

export const Default: Story = {
  args: {
    src: SAMPLE_BEAR,
    alt: '저금통 캐릭터',
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders the image with alt text', async () => {
      const img = canvas.getByRole('img', { name: '저금통 캐릭터' });
      await expect(img).toBeInTheDocument();
      await expect(img).toHaveAttribute('src', SAMPLE_BEAR);
    });
  },
};

export const Large: Story = {
  args: {
    src: SAMPLE_BEAR,
    alt: '저금통 캐릭터',
    size: 96,
  },
};

export const CroppedTopLeft: Story = {
  args: {
    src: SAMPLE_BEAR,
    alt: '저금통 캐릭터 (좌상단 정렬)',
    size: 64,
    objectPosition: 'left top',
  },
};
