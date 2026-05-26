import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../../Icon';
import styles from './Fab.module.css';

export type FabState = 'default' | 'active';

export interface FabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /**
   * Visual state.
   * - `default` — icon at reduced intensity (Icon's default state has 0.8 opacity baked into the SVG).
   * - `active` — icon at full intensity.
   */
  state?: FabState;
  'aria-label'?: string;
}

export function Fab({
  state = 'default',
  type = 'button',
  className,
  'aria-label': ariaLabel = 'AI assistant',
  ...rest
}: FabProps) {
  return (
    <button
      type={type}
      className={[styles.fab, state === 'active' && styles.active, className]
        .filter(Boolean)
        .join(' ')}
      data-state={state}
      aria-label={ariaLabel}
      {...rest}
    >
      <span className={styles.iconWrap}>
        <Icon name="kakaobank-ai" state={state} size={32} />
      </span>
    </button>
  );
}
