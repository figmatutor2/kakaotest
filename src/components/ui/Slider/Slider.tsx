import type { HTMLAttributes } from 'react';
import { SliderDot } from '../SliderDot';

export interface SliderProps extends HTMLAttributes<HTMLDivElement> {
  count?: number;
  activeIndex?: number;
  size?: number;
  gap?: number | string;
}

export function Slider({
  count = 3,
  activeIndex = 0,
  size = 2.5,
  gap = 'var(--spacing-1)',
  role = 'group',
  'aria-label': ariaLabel = 'Page indicator',
  style,
  ...rest
}: SliderProps) {
  const safeCount = Math.max(0, Math.floor(count));
  const clampedActive = Math.min(Math.max(0, Math.floor(activeIndex)), Math.max(0, safeCount - 1));

  return (
    <div
      role={role}
      aria-label={ariaLabel}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap,
        ...style,
      }}
      {...rest}
    >
      {Array.from({ length: safeCount }, (_, i) => (
        <SliderDot key={i} state={i === clampedActive ? 'active' : 'default'} size={size} />
      ))}
    </div>
  );
}
