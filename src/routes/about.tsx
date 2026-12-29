import type { Route } from './+types/about';
import { Placeholder } from '~/components/Placeholder';
import { pageMeta, SITE } from '~/lib/site';
import site from '~/styles/site.module.css';
import styles from './about.module.css';

export function meta({}: Route.MetaArgs) {
  return pageMeta('About', 'TODO(copy): about page meta description');
}

export default function About() {
  return (
    <>
      <h1>About</h1>
      <p className={site.lede}>
        I am a licensed hearing instrument specialist and software developer
        specializing in digital accessibility.
      </p>

      <section
        id="credentials"
        className={styles.credentials}
        aria-labelledby="credentials-heading"
      >
        <h2 id="credentials-heading">Credentials</h2>
        <dl>
          <div>
            <dt>Missouri Hearing Instrument Specialist License (HIS)</dt>
            <dd>State of Missouri, license #{SITE.licenseNumber}</dd>
            <dd>
              <a href="https://mopro.mo.gov/license/s/license-search">
                Verify my license with the state
              </a>
            </dd>
            <dd>Search by my name or license number.</dd>
          </div>
          <div>
            <dt>
              Certified Professional in Accessibility Core Competencies (CPACC)
            </dt>
            <dd>International Association of Accessibility Professionals</dd>
          </div>
          <div>
            <dt>
              Bachelor of Health Science in Communication Science & Disorders
              (BHS)
            </dt>
            <dd>University of Missouri</dd>
          </div>
          <div>
            <dt>
              Board Certification in Hearing Instrument Sciences (BC-HIS), 2014
              to 2019
            </dt>
            <dd>
              National Board for Certification in Hearing Instrument Sciences
            </dd>
          </div>
        </dl>
        <p className={styles.cvLinks}>
          <a href="https://rdwaller.net/assets/documents/ryan_waller_resume_public.pdf">
            View my resume
          </a>
          <a href="https://www.linkedin.com/in/rdwaller/">View my LinkedIn</a>
        </p>
      </section>

      <h2>About this shop</h2>
      <Placeholder>
        a note that R.D. Waller Hearing Solutions is Ryan's personal side
        project, not a company.
      </Placeholder>
    </>
  );
}
