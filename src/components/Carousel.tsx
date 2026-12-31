import { useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { Link } from '~/design-system';
import { CATEGORIES } from '~/lib/categories';
import { CategoryIcon, HearingAidPairArt } from './Illustrations';
import styles from './Carousel.module.css';

// TODO(photos): the drawings stand in until there are product photos.
const SLIDES = CATEGORIES.filter((c) => c.slug !== 'auracast-hearing-loops');
const SECONDS_EACH = 6;

/**
 * Product categories, one at a time. Each picture's caption links to its
 * category.
 *
 * It moves on by itself, so WCAG 2.2.2 requires a way to stop it: the pause
 * button. It also waits while the mouse is on the picture or caption, and while
 * the keyboard focus is on the link or arrows. It starts paused for people who
 * ask for reduced motion. Screen readers announce the caption only when it
 * isn't moving by itself.
 *
 * The pictures are decorative. Real photos will need alt text, and the frame's
 * aria-hidden removed.
 */
export function Carousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const current = SLIDES[index];
  const moving = playing && !hovered && !focused;
  const move = (step: number) =>
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
    }
  }, []);

  // Depends on index, so using the arrows starts the six seconds again.
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => move(1), SECONDS_EACH * 1000);
    return () => clearTimeout(timer);
  }, [moving, index]);

  // Mouse only: a tap would otherwise count as hovering until the next tap.
  const holdOnHover = {
    onPointerEnter: (e: React.PointerEvent) =>
      setHovered(e.pointerType === 'mouse'),
    onPointerLeave: () => setHovered(false),
  };

  return (
    <section aria-roledescription="carousel" aria-label="Products">
      <div className={styles.picture}>
        <button
          type="button"
          className={clsx(styles.button, styles.toggle)}
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          onClick={() => setPlaying(!playing)}
        >
          <Icon d={playing ? 'M9 6V18M15 6V18' : 'M9 6L18 12L9 18Z'} />
        </button>
        <div
          className={clsx(styles.frame, index % 2 === 1 && styles.sage)}
          aria-hidden="true"
          {...holdOnHover}
        >
          {index === 0 ? (
            <HearingAidPairArt />
          ) : (
            <CategoryIcon slug={current.slug} />
          )}
        </div>
      </div>
      <div
        className={styles.bar}
        onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
      >
        <p
          className={styles.caption}
          aria-live={moving ? 'off' : 'polite'}
          {...holdOnHover}
        >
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
            <Icon d="M15 5L8 12L15 19" />
          </button>
          <button
            type="button"
            className={styles.button}
            aria-label="Next product type"
            onClick={() => move(1)}
          >
            <Icon d="M9 5L16 12L9 19" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}
