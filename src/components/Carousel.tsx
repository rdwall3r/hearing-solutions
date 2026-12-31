import { useState } from 'react';
import { clsx } from 'clsx';
import { Link } from '~/design-system';
import { CATEGORIES } from '~/lib/categories';
import { CategoryIcon, HearingAidPairArt } from './Illustrations';
import styles from './Carousel.module.css';

// TODO(photos): the drawings stand in until there are product photos.
const SLIDES = CATEGORIES.filter((c) => c.slug !== 'auracast-hearing-loops');

/**
 * Product categories, one at a time. It never moves by itself: people use the
 * two buttons. Each picture's caption links to its category, and a screen
 * reader announces the caption when it changes.
 *
 * The pictures are decorative. Real photos will need alt text, and the frame's
 * aria-hidden removed.
 */
export function Carousel() {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];
  const move = (step: number) =>
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  return (
    <section aria-roledescription="carousel" aria-label="Products">
      <div
        className={clsx(styles.frame, index % 2 === 1 && styles.sage)}
        aria-hidden="true"
      >
        {index === 0 ? (
          <HearingAidPairArt />
        ) : (
          <CategoryIcon slug={current.slug} />
        )}
      </div>
      <div className={styles.bar}>
        <p className={styles.caption} aria-live="polite">
          <Link to={`/products/${current.slug}`}>{current.label}</Link>
        </p>
        <div className={styles.dots} aria-hidden="true">
          {SLIDES.map((c, i) => (
            <span
              key={c.slug}
              className={clsx(styles.dot, i === index && styles.current)}
            />
          ))}
        </div>
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.button}
            aria-label="Previous product type"
            onClick={() => move(-1)}
          >
            <Arrow d="M15 5L8 12L15 19" />
          </button>
          <button
            type="button"
            className={styles.button}
            aria-label="Next product type"
            onClick={() => move(1)}
          >
            <Arrow d="M9 5L16 12L9 19" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}
