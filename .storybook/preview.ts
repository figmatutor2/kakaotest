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
      options: {
        app: { name: 'app', value: 'var(--color-bg-primary)' },
        secondary: { name: 'secondary', value: 'var(--color-bg-secondary)' },
      },
    },
  },

  tags: ['autodocs'],

  initialGlobals: {
    backgrounds: {
      value: 'app',
    },
  },
};

export default preview;
