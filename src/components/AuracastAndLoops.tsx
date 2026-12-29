import { Link } from '~/design-system';
import { AuracastArt, HearingLoopArt } from '~/components/Illustrations';
import { Placeholder } from '~/components/Placeholder';
import { LOOPS_ORGANIZATION_VALUE, LOOPS_PERSONAL_VALUE } from '~/lib/order';
import site from '~/styles/site.module.css';
import styles from './AuracastAndLoops.module.css';

/**
 * The body of the Auracast and hearing (induction) loops category page: what's
 * there for individuals and for organizations, then how each one works.
 *
 * Auracast support changes quickly. Checked December 2026: iPhones have no
 * built-in Auracast (iOS 27), and some hearing aids sold as ready for it still
 * need an update. Recheck the "Good to know" text now and then.
 */
export function AuracastAndLoops() {
  return (
    <>
      <div className={styles.cards}>
        <section
          className={`${styles.card} ${styles.audience}`}
          aria-labelledby="individuals-heading"
        >
          <h2 id="individuals-heading">For individuals</h2>
          <p>
            Hear the TV at home without turning it up for everyone else, and
            connect at theaters, places of worship, and other places that have
            a system.
          </p>
          <Placeholder>
            what Ryan offers individuals: equipment, setup at home, or advice,
            and the cost.
          </Placeholder>
          <Link to={`/order?product=${LOOPS_PERSONAL_VALUE}`} variant="button">
            Ask as an individual
          </Link>
        </section>

        <section
          className={`${styles.card} ${styles.audience}`}
          aria-labelledby="organizations-heading"
        >
          <h2 id="organizations-heading">For businesses and organizations</h2>
          <p>
            Give customers, visitors, or members clearer sound in a theater,
            place of worship, or meeting room, or at a service counter.
          </p>
          <Placeholder>
            what Ryan offers organizations: equipment, installation, or advice,
            and the cost.
          </Placeholder>
          <Link
            to={`/order?product=${LOOPS_ORGANIZATION_VALUE}`}
            variant="button"
          >
            Ask as an organization
          </Link>
        </section>
      </div>

      <section
        className={`${site.band} ${site.tintBand} ${styles.how}`}
        aria-labelledby="how-heading"
      >
        <div className={site.bandInner}>
          <h2 id="how-heading" className={styles.heading}>
            How they work
          </h2>

          <div className={styles.cards}>
            <div id="auracast" className={styles.card}>
              <AuracastArt />
              <h3>Auracast</h3>
              <p>
                A Bluetooth feature. One transmitter, such as a TV or a theater’s
                sound system, broadcasts to every compatible device in range.
              </p>
              <dl>
                <dt>What you need</dt>
                <dd>
                  A hearing aid or listening device that supports Auracast, such
                  as earbuds or a separate receiver. Many Bluetooth hearing aids
                  don’t support it.
                </dd>
                <dt>How you connect</dt>
                <dd>
                  Usually by choosing the broadcast in an app or your phone’s
                  settings, much like joining Wi-Fi.
                </dd>
                <dt>Good to know</dt>
                <dd>
                  It’s still new. Some hearing aids need an update first. iPhones
                  don’t have it built in, but some hearing aid apps can connect
                  for you.
                </dd>
              </dl>
            </div>

            <div id="hearing-loops" className={styles.card}>
              <HearingLoopArt />
              <h3>Hearing loops</h3>
              <p>
                Also called induction loops. A wire around a room or at a counter
                sends sound as a magnetic signal, which a small coil in your
                hearing aid or listening device picks up.
              </p>
              <dl>
                <dt>What you need</dt>
                <dd>
                  A hearing aid or cochlear implant with that coil, called a
                  telecoil or T-coil. Without one, you can use a loop receiver
                  with headphones.
                </dd>
                <dt>How you connect</dt>
                <dd>
                  Switch your hearing aid to its telecoil setting. There’s nothing
                  to pair.
                </dd>
                <dt>Good to know</dt>
                <dd>
                  Your hearing aid may have a telecoil that was never turned on.
                  Ask whoever fitted it to check.
                </dd>
              </dl>
            </div>
          </div>

          <div className={styles.choose}>
            <h3>Which one is right for you?</h3>
            <p>
              It depends on the hearing aid or listening device you have and the
              places you want to hear better. A room can have both, and loops are
              expected to stay useful for years while Auracast spreads. If you’re
              buying a new hearing aid or listening device, ask about both.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

/** Points to the category from the assistive listening page. */
export function AuracastAndLoopsLink() {
  return (
    <p className={styles.pointer}>
      Looking for sound from a TV, a stage, or a service counter?{' '}
      <Link to="/products/auracast-hearing-loops">
        See Auracast and hearing loops
      </Link>
      .
    </p>
  );
}
