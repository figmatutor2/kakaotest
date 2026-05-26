import type { HTMLAttributes } from 'react';
import { TabBarItem } from '../TabBarItem';
import type { IconName } from '../../Icon';
import styles from './TabBar.module.css';

export interface TabBarItemConfig {
  id: string;
  icon: IconName;
  label: string;
  hasNotification?: boolean;
}

export interface TabBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabBarItemConfig[];
  activeId: string;
  onChange?: (id: string) => void;
}

export function TabBar({ items, activeId, onChange, className, ...rest }: TabBarProps) {
  return (
    <div role="tablist" className={[styles.tabBar, className].filter(Boolean).join(' ')} {...rest}>
      {items.map((item) => (
        <TabBarItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          hasNotification={item.hasNotification}
          state={item.id === activeId ? 'active' : 'default'}
          onClick={() => onChange?.(item.id)}
        />
      ))}
    </div>
  );
}
