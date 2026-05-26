import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=0-1';

const SAMPLE_KO = '카카오뱅크 디자인 시스템';
const SAMPLE_EN = 'The quick brown fox 0123';

function useTokenValue(token: string): string {
  const [value, setValue] = useState('');
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
    setValue(v);
  }, [token]);
  return value;
}

const ROW_STYLE: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '220px 80px 1fr',
  alignItems: 'baseline',
  gap: 'var(--spacing-md)',
  padding: 'var(--spacing-md) 0',
  borderBottom: '1px solid var(--primitive-gray-100)',
};

const TOKEN_LABEL_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-family-sans)',
  fontSize: 'var(--text-sm)',
  color: 'var(--color-text-primary)',
};

const VALUE_LABEL_STYLE: React.CSSProperties = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 'var(--text-xs)',
  color: 'var(--color-text-tertiary)',
};

interface TextStyleRowProps {
  token: string;
  weightToken?: string;
  trackingToken?: string;
  sample?: string;
}

function TextStyleRow({
  token,
  weightToken,
  trackingToken,
  sample = SAMPLE_KO,
}: TextStyleRowProps) {
  const fontSize = useTokenValue(token);
  return (
    <div style={ROW_STYLE}>
      <code style={TOKEN_LABEL_STYLE}>{token}</code>
      <span style={VALUE_LABEL_STYLE}>{fontSize || '—'}</span>
      <span
        style={{
          fontFamily: 'var(--font-family-sans)',
          fontSize: `var(${token})`,
          fontWeight: weightToken ? `var(${weightToken})` : 'var(--font-weight-regular)',
          letterSpacing: trackingToken ? `var(${trackingToken})` : 'normal',
          color: 'var(--color-text-primary)',
          lineHeight: 'var(--line-height-normal)',
        }}
      >
        {sample}
      </span>
    </div>
  );
}

function WeightRow({ token }: { token: string }) {
  const value = useTokenValue(token);
  return (
    <div style={ROW_STYLE}>
      <code style={TOKEN_LABEL_STYLE}>{token}</code>
      <span style={VALUE_LABEL_STYLE}>{value || '—'}</span>
      <span
        style={{
          fontFamily: 'var(--font-family-sans)',
          fontSize: 'var(--text-lg)',
          fontWeight: `var(${token})`,
          color: 'var(--color-text-primary)',
        }}
      >
        {SAMPLE_KO} · {SAMPLE_EN}
      </span>
    </div>
  );
}

function TrackingRow({ token }: { token: string }) {
  const value = useTokenValue(token);
  return (
    <div style={ROW_STYLE}>
      <code style={TOKEN_LABEL_STYLE}>{token}</code>
      <span style={VALUE_LABEL_STYLE}>{value || '—'}</span>
      <span
        style={{
          fontFamily: 'var(--font-family-sans)',
          fontSize: 'var(--text-lg)',
          letterSpacing: `var(${token})`,
          color: 'var(--color-text-primary)',
        }}
      >
        {SAMPLE_KO} · {SAMPLE_EN}
      </span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 'var(--spacing-2xl)' }}>
      <h3
        style={{
          margin: 0,
          marginBottom: 'var(--spacing-md)',
          fontSize: 'var(--text-lg)',
          fontWeight: 'var(--font-weight-semibold)',
          fontFamily: 'var(--font-family-sans)',
          color: 'var(--color-text-primary)',
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

const TEXT_STYLES: TextStyleRowProps[] = [
  {
    token: '--text-display',
    weightToken: '--font-weight-bold',
    trackingToken: '--tracking-tightest',
  },
  {
    token: '--text-title-1',
    weightToken: '--font-weight-bold',
    trackingToken: '--tracking-tightest',
  },
  {
    token: '--text-title-2',
    weightToken: '--font-weight-bold',
    trackingToken: '--tracking-tighter',
  },
  {
    token: '--text-title-3',
    weightToken: '--font-weight-semibold',
    trackingToken: '--tracking-tighter',
  },
  {
    token: '--text-subtitle',
    weightToken: '--font-weight-semibold',
    trackingToken: '--tracking-tight',
  },
  {
    token: '--text-body',
    weightToken: '--font-weight-regular',
    trackingToken: '--tracking-tighter',
  },
  {
    token: '--text-body-strong',
    weightToken: '--font-weight-bold',
    trackingToken: '--tracking-tighter',
  },
  { token: '--text-caption', weightToken: '--font-weight-regular' },
  { token: '--text-caption-strong', weightToken: '--font-weight-bold' },
  {
    token: '--text-caption-action',
    weightToken: '--font-weight-medium',
    trackingToken: '--tracking-tighter',
  },
  { token: '--text-caption-info', weightToken: '--font-weight-regular' },
  { token: '--text-label', weightToken: '--font-weight-medium' },
];

const FONT_SIZES = [
  '--text-xs',
  '--text-sm',
  '--text-base',
  '--text-md',
  '--text-lg',
  '--text-xl',
  '--text-2xl',
];

const FONT_WEIGHTS = [
  '--font-weight-regular',
  '--font-weight-medium',
  '--font-weight-semibold',
  '--font-weight-bold',
];

const TRACKING_TOKENS = [
  '--letter-spacing-tightest',
  '--letter-spacing-tighter',
  '--letter-spacing-tight',
  '--letter-spacing-normal',
];

interface TypographyTokensProps {
  scope: 'styles' | 'sizes' | 'weights' | 'tracking';
}

function TypographyTokens({ scope }: TypographyTokensProps) {
  return (
    <div
      data-testid="typography-tokens"
      style={{ padding: 'var(--spacing-lg)', backgroundColor: 'var(--color-bg-default)' }}
    >
      {scope === 'styles' && (
        <Section title="Text Styles (Figma roles)">
          {TEXT_STYLES.map((row) => (
            <TextStyleRow key={row.token} {...row} />
          ))}
        </Section>
      )}
      {scope === 'sizes' && (
        <Section title="Font Sizes (generic aliases)">
          {FONT_SIZES.map((t) => (
            <TextStyleRow key={t} token={t} />
          ))}
        </Section>
      )}
      {scope === 'weights' && (
        <Section title="Font Weights">
          {FONT_WEIGHTS.map((t) => (
            <WeightRow key={t} token={t} />
          ))}
        </Section>
      )}
      {scope === 'tracking' && (
        <Section title="Letter Spacing">
          {TRACKING_TOKENS.map((t) => (
            <TrackingRow key={t} token={t} />
          ))}
        </Section>
      )}
    </div>
  );
}

const meta = {
  title: 'Tokens/Typography',
  component: TypographyTokens,
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TypographyTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextStyles: Story = {
  args: { scope: 'styles' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('typography-tokens')).toBeInTheDocument();
  },
};

export const FontSizes: Story = {
  args: { scope: 'sizes' },
};

export const FontWeights: Story = {
  args: { scope: 'weights' },
};

export const LetterSpacing: Story = {
  args: { scope: 'tracking' },
};
