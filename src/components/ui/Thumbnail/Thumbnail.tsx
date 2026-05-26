import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Thumbnail.module.css';

export type ThumbnailVariant = 'default' | 'avatar' | 'photo';

export interface ThumbnailProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Visual variant.
   * - `default`: neutral background with an inline placeholder mark (or `children`).
   * - `avatar`: circular cropped image, intended for a person/identity.
   * - `photo`: circular cropped image, intended for a generic asset/logo.
   * @default 'default'
   */
  variant?: ThumbnailVariant;
  /** Image source — used by `avatar` and `photo` variants. */
  src?: string;
  /** Accessible image alt text. Provide for any meaningful image. */
  alt?: string;
  /** Pixel size of the (square) thumbnail. @default 32 */
  size?: number;
  /**
   * `default` variant slot — overrides the built-in placeholder mark
   * (e.g., to render a brand icon or custom vector). Ignored on `avatar`/`photo`.
   */
  children?: ReactNode;
}

/**
 * Built-in "B" mark for `default` variant (Figma node 33:261 → Vector).
 * Inlined so the icon color follows `currentColor`. ViewBox matches the
 * original 12.8×16 glyph; CSS sizes it to 40% × 50% of the parent.
 */
function DefaultMark() {
  return (
    <svg
      viewBox="0 0 12.8 16"
      className={styles.mark}
      role="presentation"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.8378 8C12.0294 7.21264 12.8125 5.86104 12.7998 4.32424C12.783 1.9116 10.7535 0 8.34088 0H0.48C0.21472 0 0 0.21472 0 0.48V15.52C0 15.7853 0.21472 16 0.48 16H8.34088C10.7493 16 12.783 14.0884 12.7998 11.6758C12.8125 10.1389 12.0294 8.78312 10.8378 8ZM6.94736 11.84H5.18736V4.16H6.94736V11.84Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Thumbnail({
  variant = 'default',
  src,
  alt = '',
  size = 32,
  children,
  className,
  style,
  ...rest
}: ThumbnailProps) {
  const variantClass =
    variant === 'avatar' ? styles.avatar : variant === 'photo' ? styles.photo : styles.default;

  const mergedStyle = {
    width: size,
    height: size,
    ...style,
  };

  return (
    <div
      className={[styles.thumbnail, variantClass, className].filter(Boolean).join(' ')}
      style={mergedStyle}
      {...rest}
    >
      {variant === 'default' ? (children ?? <DefaultMark />) : null}
      {variant === 'avatar' || variant === 'photo' ? (
        src ? (
          <img src={src} alt={alt} className={styles.image} />
        ) : null
      ) : null}
    </div>
  );
}
