import { Link } from '~/design-system';
import { AuracastArt, HearingLoopArt } from '~/components/Illustrations';
import { Placeholder } from '~/components/Placeholder';
import site from '~/styles/site.module.css';
import styles from './AuracastAndLoops.module.css';

/** Other pages link here, e.g. /products/assistive-listening#auracast-and-loops */
export const AURACAST_AND_LOOPS_ID = 'auracast-and-loops';

/**
 * Explains Auracast and hearing (induction) loops. Shown on the assistive
 * listening page, below the products.
 *
 * Auracast support changes quickly. Checked December 2026: iPhones have no
 * built-in Auracast (iOS 27), and some hearing aids sold as ready for it still
 * need an update. Recheck the "Good to know" text now and then.
 */
export function AuracastAndLoops() {
  return (
    <section
      id={AURACAST_AND_LOOPS_ID}
      className={`${site.band} ${site.tintBand} ${styles.section}`}
      aria-labelledby="auracast-and-loops-heading"
    >
      <div className={site.bandInner}>
        <h2 id="auracast-and-loops-heading" className={styles.heading}>
          Auracast and hearing loops
        </h2>
        <p className={site.lede}>
          Both send sound from a TV, a stage, or a service counter straight to
          your hearing aids or listening device, so you hear more of it and less
          of the room.
        </p>

        <div className={styles.cards}>
          <div className={styles.card}>
            <AuracastArt />
            <h3>Auracast</h3>
            <p>
              A Bluetooth feature. One transmitter, such as a TV or a theater’s
              sound system, broadcasts to every compatible device in range.
            </p>
            <dl>
              <dt>What you need</dt>
              <dd>
                Hearing aids or earbuds that support Auracast, or a separate
                receiver. Many Bluetooth hearing aids don’t support it.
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

          <div className={styles.card}>
            <HearingLoopArt />
            <h3>Hearing loops</h3>
            <p>
              Also called induction loops. A wire around a room or at a counter
              sends sound as a magnetic signal, which a small coil in your
              hearing aid picks up.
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

        <div className={styles.offer}>
          <h3>Which one is right for you?</h3>
          <p>
            It depends on the hearing aids you have and the places you want to
            hear better. A room can have both, and loops are expected to stay
            useful for years while Auracast spreads. If you’re buying new
            hearing aids, ask about both.
          </p>
          <Placeholder>
            what Ryan offers for each: equipment, setup at home, installation in
            venues, or advice, and the cost.
          </Placeholder>
          <p className={site.actions}>
            <Link to="/order" variant="button">
              Ask about Auracast or loops
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
