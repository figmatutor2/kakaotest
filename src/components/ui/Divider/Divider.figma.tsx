import React from 'react';
import figma from '@figma/code-connect';
import { Divider } from './Divider';

figma.connect(Divider, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5158', {
  example: () => <Divider orientation="horizontal" />,
});
