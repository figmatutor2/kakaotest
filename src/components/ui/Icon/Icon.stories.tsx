import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { Icon, type IconName } from './Icon';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=19-5641';

const ALL_NAMES: IconName[] = [
  'home',
  'benefit',
  'invest',
  'hamburger',
  'kakaobank-ai',
  'star',
  'bell',
  'id-card',
  'more',
];

const NAMES_WITH_ACTIVE: IconName[] = ['home', 'benefit', 'invest', 'hamburger', 'kakaobank-ai'];

const meta = {
  title: 'UI/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
  args: { name: 'home' },
  argTypes: {
    name: { control: 'select', options: ALL_NAMES },
    state: { control: 'select', options: ['default', 'active', 'color'] },
    size: { control: { type: 'number', min: 8, max: 64, step: 1 } },
    color: { control: 'color' },
    hasNotification: { control: 'boolean' },
    title: { control: 'text' },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

const cellStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 'var(--spacing-2)',
  padding: 'var(--spacing-3)',
  color: 'var(--color-icon-primary)',
};

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--text-caption)',
  color: 'var(--color-text-tertiary)',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
  gap: 'var(--spacing-2)',
};

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvas.getByRole('presentation', { hidden: true });
    await expect(svg.tagName.toLowerCase()).toBe('svg');
  },
};

export const Gallery: Story = {
  args: { name: 'home' },
  render: () => (
    <div style={gridStyle}>
      {ALL_NAMES.map((iconName) => (
        <div key={iconName} style={cellStyle}>
          <Icon name={iconName} title={iconName} />
          <span style={labelStyle}>{iconName}</span>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const homeIcon = canvas.getByRole('img', { name: 'home' });
    await expect(homeIcon).toHaveAttribute('width', '24');
  },
};

export const WithActiveState: Story = {
  args: { name: 'home', state: 'active' },
  render: () => (
    <div style={gridStyle}>
      {NAMES_WITH_ACTIVE.map((iconName) => (
        <div key={iconName} style={cellStyle}>
          <Icon name={iconName} state="active" title={`${iconName} active`} />
          <span style={labelStyle}>{iconName}</span>
        </div>
      ))}
    </div>
  ),
};

export const KakaobankAIColor: Story = {
  args: { name: 'kakaobank-ai', state: 'color' },
  render: () => (
    <div style={{ ...cellStyle, padding: 'var(--spacing-6)' }}>
      <Icon name="kakaobank-ai" state="color" size={48} title="Kakaobank AI gradient" />
      <span style={labelStyle}>kakaobank-ai / state=color</span>
    </div>
  ),
};

export const BellWithNotification: Story = {
  args: { name: 'bell', hasNotification: true },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-6)', alignItems: 'center' }}>
      <div style={cellStyle}>
        <Icon name="bell" title="bell" />
        <span style={labelStyle}>default</span>
      </div>
      <div style={cellStyle}>
        <Icon name="bell" hasNotification title="bell with notification" />
        <span style={labelStyle}>hasNotification</span>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  args: { name: 'home' },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'var(--spacing-4)' }}>
      {[12, 16, 24, 32, 48].map((s) => (
        <div key={s} style={cellStyle}>
          <Icon name="home" size={s} title={`home ${s}px`} />
          <span style={labelStyle}>{s}px</span>
        </div>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  args: { name: 'home' },
  render: () => {
    const swatches: Array<{ token: string; label: string }> = [
      { token: 'var(--color-icon-primary)', label: 'icon-primary' },
      { token: 'var(--color-icon-secondary)', label: 'icon-secondary' },
      { token: 'var(--color-icon-tertiary)', label: 'icon-tertiary' },
      { token: 'var(--color-icon-action)', label: 'icon-action' },
      { token: 'var(--color-icon-danger)', label: 'icon-danger' },
    ];
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
        {swatches.map(({ token, label }) => (
          <div key={label} style={{ ...cellStyle, color: token }}>
            <Icon name="home" title={`home ${label}`} />
            <span style={labelStyle}>{label}</span>
          </div>
        ))}
      </div>
    );
  },
};
