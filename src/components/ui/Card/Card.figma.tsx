import React from 'react';
import figma from '@figma/code-connect';
import { Card } from './Card';

// Component set — variant property `size` maps to React prop `variant` (lg | sm)
figma.connect(Card, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=186-291', {
  props: {
    size: figma.enum('size', {
      lg: 'lg',
      sm: 'sm',
    }),
  },
  example: (props) => <Card variant={props.size} title="지출 통장" amount="1,500,211원" />,
});
