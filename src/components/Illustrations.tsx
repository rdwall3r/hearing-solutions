import type { CategorySlug } from '~/lib/categories';
import styles from './Illustrations.module.css';

/*
 * Simple drawings used instead of stock photos. All are decorative (the text
 * beside each one says the same thing), so they're hidden from screen readers.
 */

/** A behind-the-ear hearing aid. Use it once per page: it has fixed ids. */
export function HearingAidArt() {
  return (
    <svg className={styles.art} viewBox="0 0 600 600" aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c3cde4" /></linearGradient>
      <clipPath id="bodyClip"><path d="M286 96C196 78 116 150 102 268C90 376 126 484 200 522C250 546 296 516 290 464C284 412 242 366 244 298C246 238 284 204 316 174C342 148 328 106 286 96Z" /></clipPath>
      </defs>
      <circle cx="310" cy="304" r="264" className={styles.disc} />
      <path d="M322 134C400 66 492 124 500 238C505 306 474 352 446 392" transform="translate(18 26)" fill="none" stroke="#1b3a8c" strokeOpacity=".45" strokeWidth="13" strokeLinecap="round" />
      <path d="M286 96C196 78 116 150 102 268C90 376 126 484 200 522C250 546 296 516 290 464C284 412 242 366 244 298C246 238 284 204 316 174C342 148 328 106 286 96Z" transform="translate(26 30)" fill="#1b3a8c" fillOpacity=".45" />
      <path d="M318 136C398 66 492 124 500 238C505 306 474 352 446 392" fill="none" stroke="#dfe6f6" strokeWidth="12" strokeLinecap="round" />
      <path d="M322 131C400 66 486 124 495 236" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M286 96C196 78 116 150 102 268C90 376 126 484 200 522C250 546 296 516 290 464C284 412 242 366 244 298C246 238 284 204 316 174C342 148 328 106 286 96Z" fill="url(#shell)" />
      <g clipPath="url(#bodyClip)">
      <path d="M330 120C230 150 196 220 194 300C192 400 262 450 236 560L360 560L360 120Z" fill="#8fa0c8" fillOpacity=".5" />
      <path d="M90 398C150 424 230 424 310 396" fill="none" stroke="#7485b0" strokeWidth="3" />
      </g>
      <path d="M124 268C134 178 192 116 268 114" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <rect x="136" y="250" width="30" height="92" rx="15" transform="rotate(5 151 296)" fill="#5e70a0" />
      <rect x="139" y="252" width="22" height="84" rx="11" transform="rotate(5 151 296)" fill="#e9eef9" />
      <path d="M206 146L226 136M244 129L266 125" stroke="#5e70a0" strokeWidth="7" strokeLinecap="round" />
      <circle cx="196" cy="470" r="8" fill="#6cc4b0" />
      <g transform="translate(440 400) rotate(35)">
      <rect x="-17" y="-24" width="34" height="58" rx="14" fill="#c3cde4" />
      <rect x="-17" y="-24" width="13" height="58" rx="6" fill="#fff" />
      <path d="M-40 66C-40 28 40 28 40 66C40 78 24 80 0 80C-24 80 -40 78 -40 66Z" fill="#6cc4b0" />
      <path d="M-31 58C-28 44 -12 39 2 39" fill="none" stroke="#c9efe6" strokeWidth="6" strokeLinecap="round" />
      </g>
      </svg>
  );
}

/** A pair of hearing aids in a charging case. */
export function HearingAidCaseArt() {
  return (
    <svg className={styles.art} viewBox="0 0 320 210" aria-hidden="true" focusable="false">
      <path d="M22 120C22 112 28 108 36 108H284C292 108 298 112 298 120V168C298 188 284 200 264 200H56C36 200 22 188 22 168Z" fill="#1b3a8c" />
      <path d="M22 126V120C22 112 28 108 36 108H284C292 108 298 112 298 120V126Z" fill="#2d57cb" />
      <path d="M90 22C62 22 46 48 48 78C49 96 56 108 56 108H104C104 92 92 84 94 66C96 50 114 46 112 32C110 24 100 22 90 22Z" fill="#fff" />
      <path d="M94 66C96 50 114 46 112 32C98 42 78 56 80 108H104C104 92 92 84 94 66Z" fill="#b7c3e0" />
      <path d="M110 30C140 14 158 44 152 72L148 108" fill="none" stroke="#8fa0c8" strokeWidth="5" />
      <path d="M230 22C258 22 274 48 272 78C271 96 264 108 264 108H216C216 92 228 84 226 66C224 50 206 46 208 32C210 24 220 22 230 22Z" fill="#fff" />
      <path d="M230 22C258 22 274 48 272 78C271 96 264 108 264 108H246C256 80 252 44 230 22Z" fill="#b7c3e0" />
      <path d="M210 30C180 14 162 44 168 72L172 108" fill="none" stroke="#8fa0c8" strokeWidth="5" />
      <circle cx="160" cy="162" r="6" fill="#6cc4b0" />
      </svg>
  );
}

/** A person wearing a hearing aid, on a laptop video call. */
export function RemoteVisitArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 230" aria-hidden="true" focusable="false">
      <path d="M62 12H338C350 12 358 20 358 32V194H42V32C42 20 50 12 62 12Z" fill="#23352f" />
      <rect x="56" y="26" width="288" height="156" rx="4" fill="#8fd6c5" />
      <path d="M128 182C130 146 158 132 200 132C242 132 270 146 272 182Z" fill="#1b3a8c" />
      <path d="M184 108H216V138C216 150 184 150 184 138Z" fill="#a8694f" />
      <ellipse cx="200" cy="88" rx="33" ry="40" fill="#c68768" />
      <path d="M165 86C160 48 180 38 202 38C228 38 242 56 235 88C230 70 220 64 204 64C186 64 172 66 165 86Z" fill="#e9e9ee" />
      <path d="M234 76C244 76 245 98 234 102" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M12 194H388C388 210 376 218 360 218H40C24 218 12 210 12 194Z" fill="#3f685b" />
      </svg>
  );
}

/** A TV broadcasting to two hearing aids. */
export function AuracastArt() {
  return (
    <svg className={styles.art} viewBox="0 0 400 200" aria-hidden="true" focusable="false">
      <rect width="400" height="200" rx="20" fill="#1b3a8c" />
      <g transform="translate(-10 32)">
        <path d="M90 22C62 22 46 48 48 78C49 96 56 108 56 108H104C104 92 92 84 94 66C96 50 114 46 112 32C110 24 100 22 90 22Z" fill="#fff" />
        <path d="M94 66C96 50 114 46 112 32C98 42 78 56 80 108H104C104 92 92 84 94 66Z" fill="#b7c3e0" />
      </g>
      <g transform="translate(410 32) scale(-1 1)">
        <path d="M90 22C62 22 46 48 48 78C49 96 56 108 56 108H104C104 92 92 84 94 66C96 50 114 46 112 32C110 24 100 22 90 22Z" fill="#fff" />
        <path d="M94 66C96 50 114 46 112 32C98 42 78 56 80 108H104C104 92 92 84 94 66Z" fill="#b7c3e0" />
      </g>
      <rect x="153" y="66" width="94" height="62" rx="8" fill="#dfe6f6" />
      <rect x="160" y="73" width="80" height="48" rx="4" fill="#2d57cb" />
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
      <path d="M104 92H296L356 172H44Z" fill="#e0ebe5" stroke="#1b3a8c" strokeWidth="7" strokeLinejoin="round" />
      <path d="M118 150C118 122 132 112 152 112C172 112 186 122 186 150Z" fill="#1b3a8c" />
      <circle cx="152" cy="82" r="23" fill="#c68768" />
      <path d="M129 80C127 58 140 52 153 52C167 52 177 60 175 79C168 68 160 67 150 67C140 67 134 70 129 80Z" fill="#e9e9ee" />
      <path d="M214 150C214 122 228 112 248 112C268 112 282 122 282 150Z" fill="#2f5548" />
      <circle cx="248" cy="82" r="23" fill="#8a5641" />
      <path d="M225 80C223 58 236 52 249 52C263 52 273 60 271 79C264 68 256 67 246 67C236 67 230 70 225 80Z" fill="#23352f" />
      <path d="M176 76C183 77 183 91 176 94M224 76C217 77 217 91 224 94" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 172H20" fill="none" stroke="#1b3a8c" strokeWidth="7" strokeLinecap="round" />
      <rect x="10" y="150" width="30" height="34" rx="6" fill="#23352f" />
      <circle cx="25" cy="162" r="4" fill="#6cc4b0" />
    </svg>
  );
}

const ICON_PATHS: Partial<Record<CategorySlug, string>> = {
  'assistive-listening':
    'M6 10H42V34H6ZM16 42H32M24 34V42M17 22V22M23 18C25 20 25 24 23 26M29 15C33 19 33 25 29 29',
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
