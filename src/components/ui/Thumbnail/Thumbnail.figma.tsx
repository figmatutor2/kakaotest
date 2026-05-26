import React from 'react';
import figma from '@figma/code-connect';
import { Thumbnail } from './Thumbnail';

// default — neutral placeholder mark
figma.connect(Thumbnail, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-261', {
  example: () => <Thumbnail variant="default" />,
});

// avatar — circular person/identity image
figma.connect(Thumbnail, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-278', {
  example: () => <Thumbnail variant="avatar" src="/avatar.png" alt="사용자 프로필" />,
});

// photo — circular asset/logo image
figma.connect(Thumbnail, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=33-277', {
  example: () => <Thumbnail variant="photo" src="/logo.png" alt="브랜드 로고" />,
});
