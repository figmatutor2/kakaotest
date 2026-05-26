import type { HTMLAttributes } from 'react';

export interface SliderDotProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'role'> {
  state?: 'default' | 'active';
  size?: number;
}

export function SliderDot({ state = 'default', size = 2.5, style, ...rest }: SliderDotProps) {
  return (
    <span
      aria-current={state === 'active' ? 'true' : undefined}
      data-state={state}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: 'var(--radius-full)',
        backgroundColor:
          state === 'active' ? 'var(--color-icon-secondary)' : 'var(--color-text-disabled)',
        ...style,
      }}
      {...rest}
    />
  );
}
