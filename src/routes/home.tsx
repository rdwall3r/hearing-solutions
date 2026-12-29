import type { Route } from './+types/home';
import { Link, Logo, Subheading } from '~/design-system';
import {
  CategoryIcon,
  HearingAidCaseArt,
  RemoteVisitArt,
} from '~/components/Illustrations';
import ryanPhoto from '~/assets/parkville_brick_cropped.jpg';
import { Placeholder } from '~/components/Placeholder';
import { CATEGORIES } from '~/lib/categories';
import { SERVICES } from '~/lib/services';
import { pageMeta, SITE } from '~/lib/site';
import site from '~/styles/site.module.css';
import styles from './home.module.css';

export function meta({}: Route.MetaArgs) {
  return pageMeta(undefined, 'TODO(copy): home page meta description');
}

// One large tile, small ones, and a wide panel for Auracast and hearing loops.
const [FEATURED, ...OTHER_CATEGORIES] = CATEGORIES;
const PANEL = OTHER_CATEGORIES.find(
  (c) => c.slug === 'auracast-hearing-loops',
)!;
const SMALL = OTHER_CATEGORIES.filter((c) => c !== PANEL);

export default function Home() {
  return (
    <>
      <section className={`${site.band} ${site.hero}`}>
        <div className={`${site.bandInner} ${styles.hero}`}>
          <div className={styles.heroText}>
            <h1>Comprehensive hearing solutions for adults</h1>
            <p className={site.lede}>
              By mail, in person in {SITE.location}, or remotely.
            </p>
            <div className={site.actions}>
              <Link to="/products" variant="button">
                Shop products
              </Link>
              <Link to="/services" variant="button-secondary">
                See services
              </Link>
            </div>
          </div>
          <div className={styles.heroArt}>
            <Logo />
          </div>
        </div>
      </section>

      <section className={site.section} aria-labelledby="shop-heading">
        <div className={styles.shopHeader}>
          <h2 id="shop-heading" className={styles.heading}>
            Shop by mail
          </h2>
          <Link to="/products" className={styles.allProducts}>
            All products
          </Link>
        </div>
        <ul role="list" className={`list-reset ${styles.categories}`}>
          <li className={styles.featured}>
            <Link to={`/products/${FEATURED.slug}`} className={styles.tile}>
              <span className={styles.featuredArt}>
                <HearingAidCaseArt />
              </span>
              {FEATURED.label}
            </Link>
          </li>
          {SMALL.map((c) => (
            <li key={c.slug}>
              <Link to={`/products/${c.slug}`} className={styles.tile}>
                <CategoryIcon slug={c.slug} />
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={`${site.panel} ${site.callout} ${styles.listening}`}>
          <div>
            <div className={styles.listeningTitle}>
              <CategoryIcon slug={PANEL.slug} />
              <h3>{PANEL.label}</h3>
            </div>
            <p>
              Sound from a TV, a stage, or a service counter, sent straight to
              your hearing aids or listening device.
            </p>
          </div>
          <Link to={`/products/${PANEL.slug}`} variant="button-secondary">
            How they work
          </Link>
        </div>
      </section>

      <div className={`${site.band} ${site.serviceBand}`}>
        <div className={`${site.bandInner} ${site.split}`}>
          <section aria-labelledby="local-heading">
            <h2 id="local-heading" className={styles.heading}>
              In person in {SITE.location}
            </h2>
            <Subheading>By appointment.</Subheading>
            <ul role="list" className={`list-reset ${site.ruledList}`}>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="remote-heading">
            <h2 id="remote-heading" className={styles.heading}>
              Remotely
            </h2>
            <Placeholder>
              what a remote visit includes, how it works, and who it is for.
            </Placeholder>
            <div className={styles.remoteArt}>
              <RemoteVisitArt />
            </div>
          </section>
        </div>
      </div>

      <section
        className={`${site.section} ${styles.about}`}
        aria-labelledby="about-heading"
      >
        <img
          className={styles.photo}
          src={ryanPhoto}
          alt="Ryan Waller, smiling, in front of a brick wall"
          width={1000}
          height={1501}
          loading="lazy"
        />
        <div>
          <h2 id="about-heading" className={styles.heading}>
            {SITE.owner}
          </h2>
          <p className={site.lede}>
            I run a small operation in {SITE.location}. I am committed to
            effective and conscientious service. See my{' '}
            <Link to="/about">about page</Link> to learn more.
          </p>
          <dl className={styles.credentials}>
            <div>
              <dt>Licensed in Missouri</dt>
              <dd>Hearing Instrument Specialist, #{SITE.licenseNumber}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className={`${site.band} ${site.hero}`}
        aria-labelledby="ask-heading"
      >
        <div className={`${site.bandInner} ${site.callout}`}>
          <div>
            <h2 id="ask-heading" className={styles.heading}>
              Ready to order, or have a question?
            </h2>
            <p>One short form covers both. Nothing is charged online.</p>
          </div>
          <Link to="/order" variant="button">
            Order or ask
          </Link>
        </div>
      </section>
    </>
  );
}
