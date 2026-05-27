import React from 'react';
import figma from '@figma/code-connect';
import { Thumbnail } from './Thumbnail';

// Component set — Figma variant property `menu` maps to React prop `variant`
figma.connect(Thumbnail, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=186-292', {
  props: {
    variant: figma.enum('menu', {
      default: 'default',
      avatar: 'avatar',
      photo: 'photo',
    }),
  },
  example: (props) => <Thumbnail {...props} />,
});
