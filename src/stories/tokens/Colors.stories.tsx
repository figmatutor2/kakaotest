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

function Swatch({ token, alias }: { token: string; alias?: string }) {
  const value = useTokenValue(token);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)',
        padding: 'var(--spacing-sm)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--primitive-gray-200)',
        backgroundColor: 'var(--color-bg-primary)',
        fontFamily: 'var(--font-family-sans)',
      }}
    >
      <div
        aria-hidden
        style={{
          width: 48,
          height: 48,
          borderRadius: 'var(--radius-xs)',
          border: '1px solid var(--primitive-gray-200)',
          backgroundImage:
            'linear-gradient(45deg, #ddd 25%, transparent 25%), linear-gradient(-45deg, #ddd 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ddd 75%), linear-gradient(-45deg, transparent 75%, #ddd 75%)',
          backgroundSize: '8px 8px',
          backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background: `var(${token})`,
          }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <code
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-primary)',
            wordBreak: 'break-all',
          }}
        >
          {token}
        </code>
        <span
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          }}
        >
          {value || '—'}
          {alias ? ` · ${alias}` : ''}
        </span>
      </div>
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
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 'var(--spacing-sm)',
        }}
      >
        {children}
      </div>
    </section>
  );
}

const PRIMITIVE_GROUPS: Record<string, string[]> = {
  Gray: [
    '--primitive-gray-50',
    '--primitive-gray-100',
    '--primitive-gray-200',
    '--primitive-gray-300',
    '--primitive-gray-400',
    '--primitive-gray-500',
    '--primitive-gray-700',
    '--primitive-gray-800',
    '--primitive-gray-900',
  ],
  Yellow: [
    '--primitive-yellow-50',
    '--primitive-yellow-100',
    '--primitive-yellow-200',
    '--primitive-yellow-300',
    '--primitive-yellow-400',
    '--primitive-yellow-500',
    '--primitive-yellow-600',
    '--primitive-yellow-700',
    '--primitive-yellow-800',
    '--primitive-yellow-900',
  ],
  Brand: [
    '--primitive-brand-orange',
    '--primitive-brand-blue',
    '--primitive-brand-red',
    '--primitive-brand-green',
  ],
  'White Alpha': [
    '--primitive-white',
    '--primitive-white-alpha-0',
    '--primitive-white-alpha-10',
    '--primitive-white-alpha-20',
    '--primitive-white-alpha-30',
    '--primitive-white-alpha-40',
    '--primitive-white-alpha-50',
    '--primitive-white-alpha-60',
    '--primitive-white-alpha-70',
    '--primitive-white-alpha-80',
    '--primitive-white-alpha-90',
  ],
  'Black Alpha': [
    '--primitive-black-alpha-0',
    '--primitive-black-alpha-10',
    '--primitive-black-alpha-20',
    '--primitive-black-alpha-30',
    '--primitive-black-alpha-40',
    '--primitive-black-alpha-50',
    '--primitive-black-alpha-60',
    '--primitive-black-alpha-70',
    '--primitive-black-alpha-80',
    '--primitive-black-alpha-90',
  ],
};

type SemanticRow = [token: string, alias: string];

const SEMANTIC_GROUPS: Record<string, SemanticRow[]> = {
  Text: [
    ['--color-text-default', 'gray-900'],
    ['--color-text-primary', 'gray-800'],
    ['--color-text-secondary', 'gray-700'],
    ['--color-text-tertiary', 'gray-500'],
    ['--color-text-placeholder', 'gray-400'],
    ['--color-text-disabled', 'gray-300'],
    ['--color-text-white', 'white'],
  ],
  Background: [
    ['--color-bg-default', 'gray-50'],
    ['--color-bg-primary', 'white'],
    ['--color-bg-secondary', 'gray-50'],
  ],
  Border: [['--color-border-default', 'yellow-400']],
  Interactive: [
    ['--color-interactive-action', 'brand-blue'],
    ['--color-interactive-warning', 'brand-orange'],
    ['--color-interactive-danger', 'brand-red'],
    ['--color-interactive-positive', 'brand-green'],
  ],
  Icon: [
    ['--color-icon-primary', 'gray-900'],
    ['--color-icon-secondary', 'gray-700'],
    ['--color-icon-tertiary', 'gray-400'],
    ['--color-icon-on-color', 'white'],
    ['--color-icon-inverse', 'gray-400'],
    ['--color-icon-border', 'gray-200'],
    ['--color-icon-danger', 'brand-red'],
    ['--color-icon-action', 'brand-blue'],
  ],
  Brand: [['--color-brand-primary', 'yellow-400']],
  Status: [
    ['--color-status-success', 'brand-green'],
    ['--color-status-error', 'brand-red'],
    ['--color-status-warning', 'brand-orange'],
    ['--color-status-info', 'brand-blue'],
  ],
};

interface ColorTokensProps {
  scope: 'primitives' | 'semantic' | 'all';
}

function ColorTokens({ scope }: ColorTokensProps) {
  return (
    <div
      data-testid="color-tokens"
      style={{ padding: 'var(--spacing-lg)', backgroundColor: 'var(--color-bg-default)' }}
    >
      {(scope === 'primitives' || scope === 'all') &&
        Object.entries(PRIMITIVE_GROUPS).map(([title, tokens]) => (
          <Section key={title} title={title}>
            {tokens.map((t) => (
              <Swatch key={t} token={t} />
            ))}
          </Section>
        ))}
      {(scope === 'semantic' || scope === 'all') &&
        Object.entries(SEMANTIC_GROUPS).map(([title, rows]) => (
          <Section key={title} title={title}>
            {rows.map(([token, alias]) => (
              <Swatch key={token} token={token} alias={alias} />
            ))}
          </Section>
        ))}
    </div>
  );
}

const meta = {
  title: 'Tokens/Colors',
  component: ColorTokens,
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: FIGMA_URL },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ColorTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primitives: Story = {
  args: { scope: 'primitives' },
};

export const Semantic: Story = {
  args: { scope: 'semantic' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('color-tokens')).toBeInTheDocument();
  },
};

export const All: Story = {
  args: { scope: 'all' },
};
