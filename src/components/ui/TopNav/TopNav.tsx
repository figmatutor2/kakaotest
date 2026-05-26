import type { HTMLAttributes } from 'react';
import { Icon } from '../Icon';
import styles from './TopNav.module.css';

export interface TopNavProps extends HTMLAttributes<HTMLElement> {
  title: string;
  hasNotification?: boolean;
  onBellClick?: () => void;
  bellLabel?: string;
}

export function TopNav({
  title,
  hasNotification = false,
  onBellClick,
  bellLabel = '알림',
  className,
  ...rest
}: TopNavProps) {
  return (
    <header
      role="banner"
      className={[styles.topNav, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className={styles.title}>
        <h1 className={styles.titleText}>{title}</h1>
      </div>
      <button
        type="button"
        className={styles.iconButton}
        onClick={onBellClick}
        aria-label={bellLabel}
      >
        <Icon name="bell" size={32} hasNotification={hasNotification} />
      </button>
    </header>
  );
}
