import type { HTMLAttributes } from 'react';
import { BottomNav, type BottomNavProps } from './BottomNav';
import { HomeIndicator } from './HomeIndicator';
import styles from './Bottom.module.css';

export interface BottomProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>,
    Pick<
      BottomNavProps,
      'items' | 'activeId' | 'onChange' | 'fabState' | 'onFabClick' | 'fabLabel'
    > {}

export function Bottom({
  items,
  activeId,
  onChange,
  fabState,
  onFabClick,
  fabLabel,
  className,
  ...rest
}: BottomProps) {
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')} {...rest}>
      <BottomNav
        items={items}
        activeId={activeId}
        onChange={onChange}
        fabState={fabState}
        onFabClick={onFabClick}
        fabLabel={fabLabel}
      />
      <HomeIndicator />
    </div>
  );
}
