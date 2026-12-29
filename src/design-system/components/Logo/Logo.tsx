import { clsx } from 'clsx';
import styles from './Logo.module.css';

export interface LogoProps {
  /** Thicker ear lines, for sizes under about 100px. */
  small?: boolean;
  className?: string;
}

/**
 * The logo mark: an ear in a ringed circle, with arrows reaching out in four
 * directions. It fills its container's width, or the size set by className.
 *
 * Decorative: always use it beside the site name or a heading, never as the
 * only content of a link.
 *
 * public/favicon.svg has its own copy of these shapes, without the arrows and
 * the ring, which are too fine to see in a browser tab. Change both together.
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
      <circle className={styles.disc} cx="120" cy="120" r="73.5" />
      <g
        className={styles.ear}
        transform="translate(71.4 58.4) scale(0.76)"
        strokeWidth={small ? 15 : 11}
      >
        <path d="M52 84C40 82 20 78 17 56C14 28 38 8 66 8C98 8 115 34 111 64C108 94 91 106 83 126C75 148 58 158 42 152C28 147 25 132 31 119C35 111 40 107 35 98" />
        <path d="M42 54C46 38 56 31 67 32C84 34 90 50 85 68C79 88 63 92 59 112" />
      </g>
    </svg>
  );
}
