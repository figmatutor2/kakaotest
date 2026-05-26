import React from 'react';
import figma from '@figma/code-connect';
import { Card } from './Card';

// Large variant — TopArea + Divider + BottomArea + actions
figma.connect(Card, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5154', {
  example: () => (
    <Card
      variant="lg"
      title="지출 통장"
      amount="1,500,211원"
      actions={[{ label: '이체' }, { label: 'ATM' }]}
      bottomRows={[{ label: '이번 달 지출', value: '850,000원' }]}
    />
  ),
});

// Small variant — TopArea only
figma.connect(Card, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5253', {
  example: () => <Card variant="sm" title="지출 통장" amount="1,500,211원" />,
});

// Component set frame — maps the parent "Card" frame containing both size variants
figma.connect(Card, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=186-291', {
  props: {
    size: figma.enum('size', {
      lg: 'lg',
      sm: 'sm',
    }),
  },
  example: (props) => <Card variant={props.size} title="지출 통장" amount="1,500,211원" />,
});
