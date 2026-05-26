import type { HTMLAttributes } from 'react';
import { TabBar, type TabBarItemConfig } from '../TabBar';
import { Fab, type FabState } from '../Fab';
import styles from './BottomNav.module.css';

export interface BottomNavProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Tab items shown in the left TabBar. */
  items: TabBarItemConfig[];
  /** Currently active tab id. */
  activeId: string;
  /** Tab change handler. */
  onChange?: (id: string) => void;
  /** Visual state of the trailing Fab. */
  fabState?: FabState;
  /** Fab click handler. */
  onFabClick?: () => void;
  /** Accessible label for the Fab. Defaults to "AI assistant". */
  fabLabel?: string;
}

export function BottomNav({
  items,
  activeId,
  onChange,
  fabState = 'default',
  onFabClick,
  fabLabel,
  className,
  ...rest
}: BottomNavProps) {
  return (
    <nav
      aria-label="Primary"
      className={[styles.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <TabBar items={items} activeId={activeId} onChange={onChange} />
      <Fab state={fabState} onClick={onFabClick} aria-label={fabLabel} />
    </nav>
  );
}
