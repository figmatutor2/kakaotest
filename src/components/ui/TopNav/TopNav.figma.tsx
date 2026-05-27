import React from 'react';
import figma from '@figma/code-connect';
import { TopNav } from './TopNav';

figma.connect(TopNav, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5725', {
  example: () => <TopNav title="카카오뱅크" hasNotification />,
});
