import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';

const FIGMA_URL =
  'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/-%EC%B9%B4%EC%B9%B4%EC%98%A4%EB%B1%85%ED%81%AC-%EC%8B%A4%EC%8A%B5--%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9D?node-id=0-1';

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
  alignItems: 'center',
  gap: 'var(--spacing-md)',
  padding: 'var(--spacing-sm) 0',
  borderBottom: '1px solid var(--primitive-gray-100)',
  fontFamily: 'var(--font-family-sans)',
};

const TOKEN_LABEL_STYLE: React.CSSProperties = {
  fontSize: 'var(--text-sm)',
  color: 'var(--color-text-primary)',
};

const VALUE_LABEL_STYLE: React.CSSProperties = {
  fontSize: 'var(--text-xs)',
  color: 'var(--color-text-tertiary)',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

function SpacingRow({ token }: { token: string }) {
  const value = useTokenValue(token);
  return (
    <div style={ROW_STYLE}>
      <code style={TOKEN_LABEL_STYLE}>{token}</code>
      <span style={VALUE_LABEL_STYLE}>{value || '—'}</span>
      <div
        aria-hidden
        style={{
          width: `var(${token})`,
          height: 24,
          background: 'var(--primitive-yellow-400)',
          borderRadius: 'var(--radius-xs)',
        }}
      />
    </div>
  );
}

function RadiusRow({ token }: { token: string }) {
  const value = useTokenValue(token);
  return (
    <div style={ROW_STYLE}>
      <code style={TOKEN_LABEL_STYLE}>{token}</code>
      <span style={VALUE_LABEL_STYLE}>{value || '—'}</span>
      <div
        aria-hidden
        style={{
          width: 96,
          height: 56,
          background: 'var(--primitive-yellow-400)',
          borderRadius: `var(${token})`,
        }}
      />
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

const PRIMITIVE_SPACING = [
  '--primitive-space-1',
  '--primitive-space-2',
  '--primitive-space-3',
  '--primitive-space-4',
  '--primitive-space-5',
  '--primitive-space-6',
  '--primitive-space-7',
  '--primitive-space-8',
];

const SEMANTIC_SPACING = [
  '--spacing-1',
  '--spacing-2',
  '--spacing-3',
  '--spacing-4',
  '--spacing-5',
  '--spacing-6',
  '--spacing-7',
  '--spacing-8',
];

const TSHIRT_SPACING = [
  '--spacing-xs',
  '--spacing-sm',
  '--spacing-md',
  '--spacing-lg',
  '--spacing-xl',
  '--spacing-2xl',
];

const RADIUS_TOKENS = [
  '--radius-xs',
  '--radius-sm',
  '--radius-md',
  '--radius-lg',
  '--radius-xl',
  '--radius-pill',
  '--radius-full',
];

interface SpacingTokensProps {
  scope: 'primitives' | 'semantic' | 'tshirt' | 'radius';
}

function SpacingTokens({ scope }: SpacingTokensProps) {
  return (
    <div
      data-testid="spacing-tokens"
      style={{ padding: 'var(--spacing-lg)', backgroundColor: 'var(--color-bg-default)' }}
    >
      {scope === 'primitives' && (
        <Section title="Primitive Spacing (space/N)">
          {PRIMITIVE_SPACING.map((t) => (
            <SpacingRow key={t} token={t} />
          ))}
        </Section>
      )}
      {scope === 'semantic' && (
        <Section title="Semantic Spacing (spacing-N)">
          {SEMANTIC_SPACING.map((t) => (
            <SpacingRow key={t} token={t} />
          ))}
        </Section>
      )}
      {scope === 'tshirt' && (
        <Section title="T-shirt Spacing Aliases">
          {TSHIRT_SPACING.map((t) => (
            <SpacingRow key={t} token={t} />
          ))}
        </Section>
      )}
      {scope === 'radius' && (
        <Section title="Radius">
          {RADIUS_TOKENS.map((t) => (
            <RadiusRow key={t} token={t} />
          ))}
        </Section>
      )}
    </div>
  );
}

const meta = {
  title: 'Tokens/Spacing',
  component: SpacingTokens,
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SpacingTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primitives: Story = {
  args: { scope: 'primitives' },
};

export const Semantic: Story = {
  args: { scope: 'semantic' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('spacing-tokens')).toBeInTheDocument();
  },
};

export const TshirtAliases: Story = {
  args: { scope: 'tshirt' },
};

export const Radius: Story = {
  args: { scope: 'radius' },
};
