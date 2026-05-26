import React from 'react';
import figma from '@figma/code-connect';
import { Banner } from './Banner';

figma.connect(Banner, 'https://www.figma.com/design/bH3qZYpNJpdFinj6DOamOf/?node-id=19-5658', {
  example: () => (
    <Banner caption="추천" title="이번 달 카드 혜택 확인하기" currentIndex={0} total={3} />
  ),
});
