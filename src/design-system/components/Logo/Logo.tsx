import { clsx } from 'clsx';
import styles from './Logo.module.css';

export interface LogoProps {
  /** Thicker ear lines, for sizes under about 100px. */
  small?: boolean;
  className?: string;
}

/**
 * The logo mark: an ear in a deep sage circle with a slim, lighter ring
 * around it. It fills its container's width, or the size set by className.
 *
 * Decorative: always use it beside the site name or a heading, never as the
 * only content of a link.
 *
 * public/favicon.svg has its own copy of the circle and ear, without the ring,
 * which is too thin to see in a browser tab. Change both together.
 */
export function Logo({ small = false, className }: LogoProps) {
  return (
    <svg
      className={clsx(styles.logo, className)}
      viewBox="0 0 240 240"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={styles.ring} cx="120" cy="120" r="115" />
      <circle className={styles.disc} cx="120" cy="120" r="100" />
      <g
        className={styles.ear}
        transform="translate(57.28 40.62) scale(0.98)"
        strokeWidth={small ? 15.5 : 12}
      >
        <path d="M52 84C40 82 20 78 17 56C14 28 38 8 66 8C98 8 115 34 111 64C108 94 91 106 83 126C75 148 58 158 42 152C28 147 25 132 31 119C35 111 40 107 35 98" />
        <path d="M42 54C46 38 56 31 67 32C84 34 90 50 85 68C79 88 63 92 59 112" />
      </g>
    </svg>
  );
}
