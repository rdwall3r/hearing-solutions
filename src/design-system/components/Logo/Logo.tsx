import { clsx } from 'clsx';
import styles from './Logo.module.css';

export interface LogoProps {
  /** Thicker ear lines, for sizes under about 100px. */
  small?: boolean;
  className?: string;
}

/**
 * The logo mark: an ear in a circle, with arrows reaching out in four
 * directions. It fills its container's width, or the size set by className.
 *
 * Decorative: always use it beside the site name or a heading, never as the
 * only content of a link.
 *
 * public/favicon.svg has its own copy of these shapes. Change both together.
 */
export function Logo({ small = false, className }: LogoProps) {
  return (
    <svg
      className={clsx(styles.logo, className)}
      viewBox="0 0 240 240"
      aria-hidden="true"
      focusable="false"
    >
      {[0, 90, 180, 270].map((angle) => (
        <path
          key={angle}
          className={styles.arrow}
          d="M120 5L142 27.6A95 95 0 0 0 98 27.6Z"
          transform={`rotate(${angle} 120 120)`}
        />
      ))}
      <circle className={styles.disc} cx="120" cy="120" r="77" />
      <g
        className={styles.ear}
        transform="translate(72.9 60) scale(0.76)"
        strokeWidth={small ? 17 : 13}
      >
        <path d="M18 62C18 28 38 10 62 10C92 10 108 34 106 64C104 94 84 104 76 124C70 142 58 152 42 148C30 145 25 135 26 124" />
        <path d="M42 66C42 47 50 37 62 37C76 37 83 49 81 64C78 83 60 86 56 104" />
      </g>
    </svg>
  );
}
