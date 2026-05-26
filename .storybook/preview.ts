import type { Preview } from '@storybook/react';
import '../src/index.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'app',
      values: [
        { name: 'app', value: 'var(--color-bg-primary)' },
        { name: 'secondary', value: 'var(--color-bg-secondary)' },
      ],
    },
  },
  tags: ['autodocs'],
};

export default preview;
