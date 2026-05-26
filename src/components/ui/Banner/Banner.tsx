// placeholder illustration — replace via prop 'illustration' or swap with exported SVG asset
import type { HTMLAttributes, ReactNode } from 'react';
import { Slider } from '../Slider';
import styles from './Banner.module.css';

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Top caption text (Typography/caption-info). */
  caption: string;
  /** Main title text (Typography/body-strong). */
  title: string;
  /** Right-side illustration slot. If omitted, a simple placeholder is rendered. */
  illustration?: ReactNode;
  /**
   * Currently active slider index (0-based).
   * @default 0
   */
  currentIndex?: number;
  /**
   * Total number of slider dots. Pass `0` to hide the slider entirely.
   * @default 3
   */
  total?: number;
  /** Click handler for the entire banner (e.g., navigate to the linked content). */
  onClick?: () => void;
  /** Additional className applied to the root element. */
  className?: string;
}

function PlaceholderIllustration() {
  return (
    <svg
      className={styles.placeholder}
      width={55}
      height={98}
      viewBox="0 0 55 98"
      role="img"
      aria-label="배너 일러스트레이션"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x={0} y={0} width={55} height={98} rx={16} ry={16} fill="var(--color-bg-secondary)" />
      <circle cx={27.5} cy={42} r={16} fill="var(--color-brand-primary)" />
    </svg>
  );
}

export function Banner({
  caption,
  title,
  illustration,
  currentIndex = 0,
  total = 3,
  onClick,
  className,
  ...rest
}: BannerProps) {
  const isClickable = typeof onClick === 'function';
  const showSlider = total > 0;

  const classes = [styles.banner, isClickable && styles.clickable, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      {...rest}
    >
      <div className={styles.labelArea}>
        <p className={styles.caption}>{caption}</p>
        <p className={styles.title}>{title}</p>
      </div>

      <div className={styles.illustration}>{illustration ?? <PlaceholderIllustration />}</div>

      {showSlider ? (
        <div className={styles.sliderArea}>
          <Slider count={total} activeIndex={currentIndex} aria-label="배너 슬라이드" />
        </div>
      ) : null}
    </div>
  );
}
