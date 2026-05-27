import type { HTMLAttributes } from 'react';
import styles from './StatusBar.module.css';

export interface StatusBarProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Time label rendered at the leading edge of the status bar.
   * @default '9:41'
   */
  time?: string;
}

/**
 * iOS-style status bar fixed at the top of the mobile home frame
 * (Figma node 19:4637 — iPhone 16 home screen).
 *
 * Renders the current time on the leading edge and the standard
 * cellular signal / Wi-Fi / battery glyphs on the trailing edge,
 * all using semantic icon and text tokens.
 */
export function StatusBar({ time = '9:41', className, ...rest }: StatusBarProps) {
  return (
    <div
      role="presentation"
      className={[styles.statusBar, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={styles.time} aria-label={`현재 시각 ${time}`}>
        {time}
      </span>
      <span className={styles.icons} aria-hidden="true">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </span>
    </div>
  );
}

function SignalIcon() {
  return (
    <svg
      width={18}
      height={12}
      viewBox="0 0 18 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      <rect x={0} y={8} width={3} height={4} rx={1} fill="currentColor" />
      <rect x={5} y={5} width={3} height={7} rx={1} fill="currentColor" />
      <rect x={10} y={2} width={3} height={10} rx={1} fill="currentColor" />
      <rect x={15} y={0} width={3} height={12} rx={1} fill="currentColor" />
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg
      width={16}
      height={12}
      viewBox="0 0 16 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      <path d="M8 11.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z" fill="currentColor" />
      <path
        d="M3.2 7.05a6.8 6.8 0 0 1 9.6 0"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M0.75 4.35a10.25 10.25 0 0 1 14.5 0"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg
      width={26}
      height={12}
      viewBox="0 0 26 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      <rect
        x={0.5}
        y={0.5}
        width={22}
        height={11}
        rx={3}
        stroke="currentColor"
        strokeOpacity={0.4}
        fill="none"
      />
      <rect x={2} y={2} width={19} height={8} rx={1.5} fill="currentColor" />
      <rect x={23.5} y={4} width={2} height={4} rx={1} fill="currentColor" opacity={0.4} />
    </svg>
  );
}
