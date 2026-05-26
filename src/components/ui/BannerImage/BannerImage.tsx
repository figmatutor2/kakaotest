import type { HTMLAttributes } from 'react';
import styles from './BannerImage.module.css';

const BANNER_IMAGE_SRC = '/images/showcase/banner-search.png';

export interface BannerImageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Accessible alt text for the underlying `<img>`. The illustration is
   * decorative by default, so the empty string is used unless overridden.
   * @default ''
   */
  alt?: string;
  /** Additional className applied to the root element. */
  className?: string;
}

/**
 * Fixed decorative illustration used inside `Banner` (Figma node 172:695).
 * Renders the exported search/card illustration at a fixed 98 × 55 footprint
 * with a 16px corner radius.
 */
export function BannerImage({ alt = '', className, ...rest }: BannerImageProps) {
  return (
    <div className={[styles.bannerImage, className].filter(Boolean).join(' ')} {...rest}>
      <img
        src={BANNER_IMAGE_SRC}
        alt={alt}
        className={styles.img}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
