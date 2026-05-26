import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import styles from './Category.module.css';

export interface CategoryItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: IconName;
}

export function CategoryItem({
  label,
  icon,
  type = 'button',
  className,
  ...rest
}: CategoryItemProps) {
  return (
    <button type={type} className={[styles.item, className].filter(Boolean).join(' ')} {...rest}>
      {icon ? <Icon name={icon} size={20} /> : null}
      <span>{label}</span>
    </button>
  );
}

export interface CategoryProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Category({ children, className, ...rest }: CategoryProps) {
  return (
    <div className={[styles.category, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </div>
  );
}
