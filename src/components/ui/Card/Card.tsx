import type { HTMLAttributes, ReactNode } from 'react';
import { Button } from '../Button';
import { Divider } from '../Divider';
import { Icon } from '../Icon';
import styles from './Card.module.css';

export type CardVariant = 'lg' | 'sm';

export interface CardAction {
  /** Button label text. */
  label: string;
  /** Click handler. */
  onClick?: () => void;
}

export interface CardBottomRow {
  /** Left-aligned label (Typography/caption-strong). */
  label: string;
  /** Right-aligned value — string or arbitrary node (e.g., image/thumbnail). */
  value: ReactNode;
}

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Card layout variant.
   * - `lg`: TopArea + Divider + BottomArea + actions.
   * - `sm`: TopArea only (More icon + Container).
   * @default 'lg'
   */
  variant?: CardVariant;
  /** Container title (e.g., "지출 통장"). Typography/caption-info. */
  title: string;
  /** Amount text (e.g., "1,500,211원"). Typography/title-2. */
  amount: string;
  /** Whether to render the star icon next to the title. @default true */
  showTitleStar?: boolean;
  /** Thumbnail slot — pass a `<Thumbnail />` instance. Omit to hide the leading thumbnail. */
  thumbnail?: ReactNode;
  /** Whether to render the "more" icon in the top-right. @default true */
  showMore?: boolean;
  /** Click handler for the "more" icon button. */
  onMoreClick?: () => void;
  /** Right-aligned action buttons in TopArea (lg only). */
  actions?: CardAction[];
  /** Rows rendered in BottomArea (lg only). */
  bottomRows?: CardBottomRow[];
}

export function Card({
  variant = 'lg',
  title,
  amount,
  showTitleStar = true,
  thumbnail,
  showMore = true,
  onMoreClick,
  actions,
  bottomRows,
  className,
  ...rest
}: CardProps) {
  const isLg = variant === 'lg';

  return (
    <div
      className={[styles.card, isLg ? styles.lg : styles.sm, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className={styles.inner}>
        <div className={styles.topArea}>
          {showMore ? (
            <div className={styles.moreRow}>
              <button
                type="button"
                className={styles.moreButton}
                onClick={onMoreClick}
                aria-label="더보기"
              >
                <Icon name="more" />
              </button>
            </div>
          ) : null}

          <div className={styles.container}>
            {thumbnail ? <div className={styles.thumbnailSlot}>{thumbnail}</div> : null}
            <div className={styles.labelContainer}>
              <div className={styles.titleRow}>
                <p className={styles.title}>{title}</p>
                {showTitleStar ? <Icon name="star" size={12} title="즐겨찾기" /> : null}
              </div>
              <p className={styles.amount}>{amount}</p>
            </div>
          </div>

          {isLg && actions && actions.length > 0 ? (
            <div className={styles.buttonArea}>
              {actions.map((action) => (
                <Button key={action.label} onClick={action.onClick} className={styles.actionButton}>
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
        </div>

        {isLg && bottomRows && bottomRows.length > 0 ? (
          <>
            <Divider />
            <div className={styles.bottomArea}>
              {bottomRows.map((row) => (
                <div key={row.label} className={styles.optionRow}>
                  <p className={styles.rowLabel}>{row.label}</p>
                  <div className={styles.rowValue}>
                    {typeof row.value === 'string' ? (
                      <span className={styles.rowValueText}>{row.value}</span>
                    ) : (
                      row.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
