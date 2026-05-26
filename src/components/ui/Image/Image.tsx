import type { CSSProperties, HTMLAttributes, ImgHTMLAttributes } from 'react';
import styles from './Image.module.css';

export type ImageObjectFit = NonNullable<CSSProperties['objectFit']>;

export interface ImageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Image source URL. */
  src: string;
  /** Accessible image alt text. Pass empty string for decorative images. */
  alt?: string;
  /** Pixel size of the (square) image container. @default 32 */
  size?: number;
  /**
   * CSS `object-fit` for the inner image. `cover` fills the frame and crops;
   * `contain` shows the whole image with letterboxing. @default 'cover'
   */
  objectFit?: ImageObjectFit;
  /**
   * CSS `object-position` for fine-grained crop control. @default 'center'
   */
  objectPosition?: CSSProperties['objectPosition'];
  /** Native `<img>` `loading` attribute. @default 'lazy' */
  loading?: ImgHTMLAttributes<HTMLImageElement>['loading'];
  /** Fired when the underlying `<img>` fails to load. */
  onError?: ImgHTMLAttributes<HTMLImageElement>['onError'];
}

/**
 * Square image slot (Figma node 38:275). Unlike `Thumbnail`, it has no
 * border-radius and is intended for character/illustration assets that may
 * visually bleed beyond the container. The image is `object-fit`d inside an
 * `overflow:hidden` square.
 */
export function Image({
  src,
  alt = '',
  size = 32,
  objectFit = 'cover',
  objectPosition = 'center',
  loading = 'lazy',
  onError,
  className,
  style,
  ...rest
}: ImageProps) {
  const mergedStyle: CSSProperties = {
    width: size,
    height: size,
    ...style,
  };

  return (
    <div
      className={[styles.image, className].filter(Boolean).join(' ')}
      style={mergedStyle}
      {...rest}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className={styles.img}
          style={{ objectFit, objectPosition }}
          loading={loading}
          decoding="async"
          onError={onError}
        />
      ) : null}
    </div>
  );
}
