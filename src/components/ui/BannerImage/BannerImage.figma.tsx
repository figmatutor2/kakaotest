import React from 'react';
import figma from '@figma/code-connect';
import { BannerImage } from './BannerImage';

figma.connect(BannerImage, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=172-695', {
  example: () => <BannerImage />,
});
