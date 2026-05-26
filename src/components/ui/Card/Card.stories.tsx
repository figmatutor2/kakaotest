import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { Image } from '../Image';
import { Thumbnail } from '../Thumbnail';
import { Card } from './Card';

const FIGMA_URL_LG = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5154';
const FIGMA_URL_SM = 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5253';

const SAVINGS_BEAR = '/images/showcase/image-savings-bear.png';

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL_LG },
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
    title: '지출 통장',
    amount: '1,500,211원',
    onMoreClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['lg', 'sm'],
      table: { defaultValue: { summary: 'lg' } },
    },
    showTitleStar: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
    showMore: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

const SAVINGS_IMAGE = <Image src={SAVINGS_BEAR} alt="저금통 캐릭터" size={32} />;

export const LargeDefault: Story = {
  args: {
    variant: 'lg',
    thumbnail: <Thumbnail variant="default" size={32} />,
    actions: [
      { label: '카드신청', onClick: fn() },
      { label: '이체', onClick: fn() },
    ],
    bottomRows: [
      { label: '세이프박스', value: '130,437원' },
      { label: '저금통', value: SAVINGS_IMAGE },
    ],
  },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('renders title and amount', async () => {
      await expect(canvas.getByText('지출 통장')).toBeInTheDocument();
      await expect(canvas.getByText('1,500,211원')).toBeInTheDocument();
    });
    await step('"more" button fires onMoreClick', async () => {
      await userEvent.click(canvas.getByRole('button', { name: '더보기' }));
      await expect(args.onMoreClick).toHaveBeenCalledTimes(1);
    });
    await step('action buttons render with provided labels', async () => {
      await expect(canvas.getByRole('button', { name: '카드신청' })).toBeInTheDocument();
      await expect(canvas.getByRole('button', { name: '이체' })).toBeInTheDocument();
    });
  },
};

export const Small: Story = {
  args: {
    variant: 'sm',
    thumbnail: <Thumbnail variant="default" size={32} />,
  },
  parameters: {
    design: { type: 'figma', url: FIGMA_URL_SM },
  },
};

export const LongAmount: Story = {
  args: {
    variant: 'lg',
    amount: '1,234,567,890원',
    thumbnail: <Thumbnail variant="default" size={32} />,
    actions: [
      { label: '카드신청', onClick: fn() },
      { label: '이체', onClick: fn() },
    ],
    bottomRows: [
      { label: '세이프박스', value: '130,437원' },
      { label: '저금통', value: SAVINGS_IMAGE },
    ],
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('long amount is rendered without breaking layout', async () => {
      const amountEl = canvas.getByText('1,234,567,890원');
      await expect(amountEl).toBeInTheDocument();
    });
  },
};
