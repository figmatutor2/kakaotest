import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { Banner } from './Banner';
import { BannerImage } from '../BannerImage';

const FIGMA_URL = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5658';

const meta = {
  title: 'UI/Banner',
  component: Banner,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          width: '393px',
          padding: '0 var(--spacing-7)',
          boxSizing: 'border-box',
        }}
      >
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  args: {
    caption: '종소세 신고하기 기간이에요!',
    title: '종소세 신고부터 계산까지 한번에',
    currentIndex: 0,
    total: 3,
    onClick: fn(),
    illustration: <BannerImage />,
  },
  argTypes: {
    currentIndex: { control: { type: 'number', min: 0 } },
    total: { control: { type: 'number', min: 0 } },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders caption and title', async () => {
      await expect(canvas.getByText('종소세 신고하기 기간이에요!')).toBeInTheDocument();
      await expect(canvas.getByText('종소세 신고부터 계산까지 한번에')).toBeInTheDocument();
    });
    await step('clicking the banner fires onClick', async () => {
      await userEvent.click(canvas.getByRole('button'));
      await expect(args.onClick).toHaveBeenCalled();
    });
  },
};
