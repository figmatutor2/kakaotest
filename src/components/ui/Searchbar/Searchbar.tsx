import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../Icon';
import styles from './Searchbar.module.css';

export interface SearchbarProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

/**
 * Searchbar — pill-shaped, shadowed button that triggers the search affordance.
 *
 * Renders the kakaobank-ai icon with the brand gradient (`state="color"`) and a
 * label, matching the single Figma variant. The icon's brand gradient is baked
 * into the SVG; there are no token-driven color variants on this component.
 */
export function Searchbar({ label, type = 'button', className, ...rest }: SearchbarProps) {
  return (
    <button
      type={type}
      className={[styles.searchbar, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Icon name="kakaobank-ai" size={24} state="color" />
      <span className={styles.label}>{label}</span>
    </button>
  );
}
