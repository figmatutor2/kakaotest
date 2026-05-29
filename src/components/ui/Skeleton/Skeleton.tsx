import type { CSSProperties, HTMLAttributes } from 'react';
import styles from './Skeleton.module.css';

export type SkeletonVariant = 'card-lg' | 'card-sm' | 'banner' | 'category-item' | 'text';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Visual variant matching a placeholder shape in the design system.
   * @default 'text'
   */
  variant?: SkeletonVariant;
  /** Override width (e.g., text lines). */
  width?: CSSProperties['width'];
  /** Override height. */
  height?: CSSProperties['height'];
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  className,
  style,
  ...rest
}: SkeletonProps) {
  const variantClass =
    variant === 'card-lg'
      ? styles.cardLg
      : variant === 'card-sm'
        ? styles.cardSm
        : variant === 'banner'
          ? styles.banner
          : variant === 'category-item'
            ? styles.categoryItem
            : styles.text;

  if (variant === 'category-item') {
    return (
      <div
        className={[styles.categoryWrap, className].filter(Boolean).join(' ')}
        role="status"
        aria-busy="true"
        aria-label="로딩 중"
        style={style}
        {...rest}
      >
        <div className={[styles.shimmer, styles.categoryIcon].join(' ')} />
        <div className={[styles.shimmer, styles.categoryLabel].join(' ')} />
      </div>
    );
  }

  return (
    <div
      className={[styles.shimmer, variantClass, className].filter(Boolean).join(' ')}
      role="status"
      aria-busy="true"
      aria-label="로딩 중"
      style={{ width, height, ...style }}
      {...rest}
    />
  );
}
