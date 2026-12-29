import type { CategorySlug } from '~/lib/categories';
import styles from './Illustrations.module.css';

/*
 * Simple drawings used instead of stock photos. All are decorative (the text
 * beside each one says the same thing), so they're hidden from screen readers.
 */

/** A pair of behind-the-ear hearing aids, each with a thin wire and a dome. */
export function HearingAidPairArt() {
  const aid = (
    <>
      <path d="M46 10C18 22 4 62 12 106C13 112 17 115 23 114L56 108C62 107 64 103 63 97C58 74 58 50 69 29C72 23 70 18 64 15L57 10C53 8 50 8 46 10Z" />
      {/* Microphone slots, then the button */}
      <path d="M44 26L50 30M37 34L43 38" />
      <path
        d="M-6 -9A6 6 0 0 1 6 -9V9A6 6 0 0 1 -6 9ZM-6 0H6"
        transform="translate(34 70) rotate(6)"
      />
      <path d="M71 21C95 -2 130 18 130 58C130 74 126 82 120 90" />
      <path
        d="M-6 0H6V13H-6ZM-19 18A19 5.5 0 0 1 19 18A19 5.5 0 0 1 -19 18C-19 31 -10 36 0 36C10 36 19 31 19 18"
        transform="translate(120 90) rotate(28)"
      />
    </>
  );
  return (
    <svg className={styles.lineArt} viewBox="0 0 300 136" aria-hidden="true" focusable="false">
      <g transform="translate(142 0) scale(-1 1)">{aid}</g>
      <g transform="translate(158 0)">{aid}</g>
    </svg>
  );
}

/** A person on a laptop video call. */
export function RemoteVisitArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 230" aria-hidden="true" focusable="false">
      <path d="M62 12H338C350 12 358 20 358 32V194H42V32C42 20 50 12 62 12Z" fill="#23352f" />
      <rect x="56" y="26" width="288" height="156" rx="4" fill="#8fd6c5" />
      <path d="M116 182C118 152 154 139 200 139C246 139 282 152 284 182Z" fill="#1a2c66" />
      <circle cx="200" cy="83" r="45" fill="#1a2c66" />
      <path d="M12 194H388C388 210 376 218 360 218H40C24 218 12 210 12 194Z" fill="#3f685b" />
      </svg>
  );
}

/** A plain head and shoulders. x and y are the center of the head. */
function Person({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={fill}>
      <path d="M-46 69C-45 48 -24 38 0 38C24 38 45 48 46 69Z" />
      <circle r="30" />
    </g>
  );
}

/**
 * A circle beside a person, showing what they listen with: a hearing aid
 * behind an ear (the ear is the logo's), or headphones. `ring` is the color
 * behind the circle, which sets it apart from the person.
 */
function DeviceBadge({
  x,
  y,
  device,
  ring,
}: {
  x: number;
  y: number;
  device: 'hearing-aid' | 'headphones';
  ring: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle r="36" fill="#fff" stroke={ring} strokeWidth="5" />
      {device === 'hearing-aid' ? (
        <g transform="translate(-22.5 -21.5) scale(0.29)">
          <path d="M70 -14C118 -18 146 22 137 72C134 92 124 108 113 118C107 122 100 116 103 109C116 88 126 62 118 38C110 14 92 4 70 2C60 0 60 -13 70 -14Z" fill="#2b8a79" stroke="#2b8a79" strokeWidth="8" />
          <path d="M52 84C40 82 20 78 17 56C14 28 38 8 66 8C98 8 115 34 111 64C108 94 91 106 83 126C75 148 58 158 42 152C28 147 25 132 31 119C35 111 40 107 35 98M42 54C46 38 56 31 67 32C84 34 90 50 85 68C79 88 63 92 59 112" stroke="#1a2c66" strokeWidth="13" />
        </g>
      ) : (
        <g transform="translate(-26.4 -26.9) scale(1.1)" stroke="#2b8a79" strokeWidth="4.4">
          <path d="M8 28V24A16 16 0 0 1 40 24V28" />
          <path d="M8 26H11A4 4 0 0 1 15 30V38A4 4 0 0 1 11 42H10A4 4 0 0 1 6 38V28ZM40 26H37A4 4 0 0 0 33 30V38A4 4 0 0 0 37 42H38A4 4 0 0 0 42 38V28Z" fill="#2b8a79" />
        </g>
      )}
    </g>
  );
}

/** A TV broadcasting to two people, one with a hearing aid and one with headphones. */
export function AuracastArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 200" aria-hidden="true" focusable="false">
      <rect width="400" height="200" rx="20" fill="#1a2c66" />
      <rect x="153" y="66" width="94" height="62" rx="8" fill="#dfe6f6" />
      <rect x="160" y="73" width="80" height="48" rx="4" fill="#35509c" />
      <path d="M194 85L212 97L194 109Z" fill="#fff" />
      <path d="M200 128V140M178 142H222" fill="none" stroke="#dfe6f6" strokeWidth="6" strokeLinecap="round" />
      <path d="M140 82C134 91 134 103 140 112M126 72C116 87 116 107 126 122M260 82C266 91 266 103 260 112M274 72C284 87 284 107 274 122" fill="none" stroke="#6cc4b0" strokeWidth="6" strokeLinecap="round" />
      <Person x={66} y={64} fill="#dfe6f6" />
      <Person x={334} y={64} fill="#dfe6f6" />
      <DeviceBadge x={94} y={149} device="hearing-aid" ring="#1a2c66" />
      <DeviceBadge x={306} y={149} device="headphones" ring="#1a2c66" />
    </svg>
  );
}

/**
 * Two people in a room with a loop of wire around its floor, one with a
 * hearing aid and one with headphones.
 */
export function HearingLoopArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 200" aria-hidden="true" focusable="false">
      <rect width="400" height="200" rx="20" fill="#8fd6c5" />
      <path d="M84 62H316L372 180H28Z" fill="#e0ebe5" stroke="#2f5548" strokeWidth="7" strokeLinejoin="round" />
      <rect x="10" y="158" width="30" height="34" rx="6" fill="#23352f" />
      <circle cx="25" cy="170" r="4" fill="#6cc4b0" />
      <Person x={152} y={66} fill="#1a2c66" />
      <Person x={248} y={66} fill="#1a2c66" />
      <DeviceBadge x={112} y={134} device="hearing-aid" ring="#e0ebe5" />
      <DeviceBadge x={288} y={134} device="headphones" ring="#e0ebe5" />
    </svg>
  );
}

const ICON_PATHS: Partial<Record<CategorySlug, string>> = {
  'assistive-listening':
    'M6 10H42V34H6ZM16 42H32M24 34V42M17 22V22M23 18C25 20 25 24 23 26M29 15C33 19 33 25 29 29',
  // One source reaching several listeners.
  'auracast-hearing-loops':
    'M21 6A3 3 0 1 0 27 6A3 3 0 1 0 21 6M17 13A9.5 9.5 0 0 0 31 13M12.5 18.5A16.5 16.5 0 0 0 35.5 18.5M6 31.5A4 4 0 1 0 14 31.5A4 4 0 1 0 6 31.5M34 31.5A4 4 0 1 0 42 31.5A4 4 0 1 0 34 31.5M3 45A7 7 0 0 1 17 45M31 45A7 7 0 0 1 45 45',
  alerting:
    'M12 34C15 30 15 26 15 21A9 9 0 0 1 33 21C33 26 33 30 36 34ZM21 39A3.5 3.5 0 0 0 27 39M7 14C5 18 5 22 6 26M41 14C43 18 43 22 42 26',
  'hearing-protection':
    'M8 28V24A16 16 0 0 1 40 24V28M8 26H11A4 4 0 0 1 15 30V38A4 4 0 0 1 11 42H10A4 4 0 0 1 6 38V28ZM40 26H37A4 4 0 0 0 33 30V38A4 4 0 0 0 37 42H38A4 4 0 0 0 42 38V28Z',
  accessories:
    'M8 16H36A4 4 0 0 1 40 20V32A4 4 0 0 1 36 36H8A4 4 0 0 1 4 32V20A4 4 0 0 1 8 16ZM40 23H44V29H40M12 23V29M19 23V29M26 23V29',
};

export function CategoryIcon({ slug }: { slug: CategorySlug }) {
  const path = ICON_PATHS[slug];
  if (!path) return null;
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}
