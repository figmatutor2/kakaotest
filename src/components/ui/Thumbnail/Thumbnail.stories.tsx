import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Icon } from '../Icon';
import { Thumbnail } from './Thumbnail';

const FIGMA_URL = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-261';

const meta = {
  title: 'UI/Thumbnail',
  component: Thumbnail,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'avatar', 'photo'],
      table: { defaultValue: { summary: 'default' } },
    },
    size: {
      control: { type: 'number', min: 16, max: 96, step: 4 },
      table: { defaultValue: { summary: '32' } },
    },
  },
} satisfies Meta<typeof Thumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

/* Local Figma-exported samples (public/images/showcase/). */
const SAMPLE_AVATAR = '/images/showcase/thumbnail-avatar-ryan.png';
const SAMPLE_PHOTO = '/images/showcase/thumbnail-photo-person.png';

export const Default: Story = {
  args: { variant: 'default' },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-261',
    },
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders the built-in placeholder mark', async () => {
      // No img since no src for default
      await expect(canvas.queryByRole('img')).not.toBeInTheDocument();
    });
  },
};

export const Avatar: Story = {
  args: {
    variant: 'avatar',
    src: SAMPLE_AVATAR,
    alt: '사용자 프로필 사진',
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-278',
    },
  },
};

export const Photo: Story = {
  args: {
    variant: 'photo',
    src: SAMPLE_PHOTO,
    alt: '저금통 사진',
  },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-277',
    },
  },
};

export const CustomSize: Story = {
  args: {
    variant: 'avatar',
    src: SAMPLE_AVATAR,
    alt: '프로필',
    size: 64,
  },
};

/**
 * `default` variant에 `children`을 넘기면 placeholder 대신 사용자 노드를 렌더.
 */
export const WithCustomIcon: Story = {
  args: {
    variant: 'default',
    children: <Icon name="star" size={16} title="별표" />,
  },
};
