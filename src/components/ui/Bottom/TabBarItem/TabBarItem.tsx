import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../Icon';
import styles from './TabBarItem.module.css';

export type TabBarItemState = 'default' | 'active';

export interface TabBarItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  label: string;
  state?: TabBarItemState;
  hasNotification?: boolean;
}

export function TabBarItem({
  icon,
  label,
  state = 'default',
  hasNotification = false,
  type = 'button',
  className,
  ...rest
}: TabBarItemProps) {
  const isActive = state === 'active';
  return (
    <button
      type={type}
      role="tab"
      aria-selected={isActive}
      data-state={state}
      className={[styles.item, isActive && styles.active, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={styles.iconWrap}>
        <Icon name={icon} state={state} size={24} />
        {hasNotification && <span className={styles.dot} aria-hidden="true" />}
      </span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
