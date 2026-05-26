import type { HTMLAttributes } from 'react';
import styles from './HomeIndicator.module.css';

export type HomeIndicatorProps = HTMLAttributes<HTMLDivElement>;

export function HomeIndicator({ className, ...rest }: HomeIndicatorProps) {
  return (
    <div
      aria-hidden="true"
      className={[styles.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className={styles.pill} />
    </div>
  );
}
