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

/** A person wearing a hearing aid, on a laptop video call. */
export function RemoteVisitArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 230" aria-hidden="true" focusable="false">
      <path d="M62 12H338C350 12 358 20 358 32V194H42V32C42 20 50 12 62 12Z" fill="#23352f" />
      <rect x="56" y="26" width="288" height="156" rx="4" fill="#8fd6c5" />
      <path d="M116 182C118 152 154 139 200 139C246 139 282 152 284 182Z" fill="#1a2c66" />
      <circle cx="200" cy="83" r="45" fill="#1a2c66" />
      {/* The hearing aid: its body behind the ear, and a wire into the ear. */}
      <g transform="translate(-50 -17) scale(1.22)">
        <path d="M223 66C235 66 240 78 236 91C234 98 228 101 224 98C221 95 225 90 225 83C225 77 219 74 217 71C216 68 219 66 223 66Z" fill="#fff" />
        <path d="M219 69C208 68 204 76 207 84" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="208" cy="87" r="5" fill="#fff" />
      </g>
      <path d="M12 194H388C388 210 376 218 360 218H40C24 218 12 210 12 194Z" fill="#3f685b" />
      </svg>
  );
}

/** A TV broadcasting to two hearing aids. */
export function AuracastArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 200" aria-hidden="true" focusable="false">
      <rect width="400" height="200" rx="20" fill="#1a2c66" />
      <g transform="translate(-10 32)">
        <path d="M90 22C62 22 46 48 48 78C49 96 56 108 56 108H104C104 92 92 84 94 66C96 50 114 46 112 32C110 24 100 22 90 22Z" fill="#fff" />
        <path d="M94 66C96 50 114 46 112 32C98 42 78 56 80 108H104C104 92 92 84 94 66Z" fill="#b7c3e0" />
      </g>
      <g transform="translate(410 32) scale(-1 1)">
        <path d="M90 22C62 22 46 48 48 78C49 96 56 108 56 108H104C104 92 92 84 94 66C96 50 114 46 112 32C110 24 100 22 90 22Z" fill="#fff" />
        <path d="M94 66C96 50 114 46 112 32C98 42 78 56 80 108H104C104 92 92 84 94 66Z" fill="#b7c3e0" />
      </g>
      <rect x="153" y="66" width="94" height="62" rx="8" fill="#dfe6f6" />
      <rect x="160" y="73" width="80" height="48" rx="4" fill="#35509c" />
      <path d="M194 85L212 97L194 109Z" fill="#fff" />
      <path d="M200 128V140M178 142H222" fill="none" stroke="#dfe6f6" strokeWidth="6" strokeLinecap="round" />
      <path d="M140 82C134 91 134 103 140 112M126 72C116 87 116 107 126 122M260 82C266 91 266 103 260 112M274 72C284 87 284 107 274 122" fill="none" stroke="#6cc4b0" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Two people in a room with a loop of wire around its floor. */
export function HearingLoopArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 200" aria-hidden="true" focusable="false">
      <rect width="400" height="200" rx="20" fill="#8fd6c5" />
      <path d="M104 92H296L356 172H44Z" fill="#e0ebe5" stroke="#1a2c66" strokeWidth="7" strokeLinejoin="round" />
      <path d="M118 150C118 122 132 112 152 112C172 112 186 122 186 150Z" fill="#1a2c66" />
      <circle cx="152" cy="82" r="23" fill="#c68768" />
      <path d="M129 80C127 58 140 52 153 52C167 52 177 60 175 79C168 68 160 67 150 67C140 67 134 70 129 80Z" fill="#e9e9ee" />
      <path d="M214 150C214 122 228 112 248 112C268 112 282 122 282 150Z" fill="#2f5548" />
      <circle cx="248" cy="82" r="23" fill="#8a5641" />
      <path d="M225 80C223 58 236 52 249 52C263 52 273 60 271 79C264 68 256 67 246 67C236 67 230 70 225 80Z" fill="#23352f" />
      <path d="M176 76C183 77 183 91 176 94M224 76C217 77 217 91 224 94" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 172H20" fill="none" stroke="#1a2c66" strokeWidth="7" strokeLinecap="round" />
      <rect x="10" y="150" width="30" height="34" rx="6" fill="#23352f" />
      <circle cx="25" cy="162" r="4" fill="#6cc4b0" />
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
