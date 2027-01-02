import type { Route } from './+types/about';
import ryanPhoto from '~/assets/parkville_brick_cropped.jpg';
import { FileIcon, LinkedInIcon } from '~/components/LinkIcons';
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
      <div className={styles.intro}>
        <img
          className={styles.photo}
          src={ryanPhoto}
          alt="Ryan Waller, smiling, in front of a brick wall"
          width={1000}
          height={1501}
        />
        <div>
          <h1>About</h1>
          <p className={site.lede}>
            I am a licensed hearing instrument specialist and software developer
            specializing in digital accessibility.
          </p>
        </div>
      </div>

      <section
        id="credentials"
        className={styles.credentials}
        aria-labelledby="credentials-heading"
      >
        <h2 id="credentials-heading">Credentials</h2>
        <dl>
          <div>
            <dt>Missouri Hearing Instrument Specialist License (HIS)</dt>
            <dd>
              <a href="https://mopro.mo.gov/license/s/license-search">
                State of Missouri
              </a>
              , license #{SITE.licenseNumber}
            </dd>
          </div>
          <div>
            <dt>
              Certified Professional in Accessibility Core Competencies (CPACC)
            </dt>
            <dd>
              <a href="https://www.accessibilityassociation.org/cpacc">
                International Association of Accessibility Professionals
              </a>
            </dd>
          </div>
          <div>
            <dt>
              Bachelor of Health Science in Communication Science & Disorders
              (BHS)
            </dt>
            <dd>
              <a href="https://healthsciences.missouri.edu/speech-language-and-hearing-sciences/bachelors-degree/">
                University of Missouri
              </a>
            </dd>
          </div>
          <div>
            <dt>
              Professional Certificate in Information Accessibility Design and
              Policy (IADP)
            </dt>
            <dd>
              <a href="https://iadp.ahs.illinois.edu/">University of Illinois</a>
            </dd>
          </div>
          <div>
            <dt>
              Board Certification in Hearing Instrument Sciences (BC-HIS,
              expired)
            </dt>
            <dd>
              <a href="https://www.nbc-his.com/">
                National Board for Certification in Hearing Instrument Sciences
              </a>
            </dd>
          </div>
        </dl>
        <p className={styles.cvLinks}>
          <a href="https://rdwaller.net/assets/documents/ryan_waller_resume_public.pdf">
            <FileIcon />
            View my resume
          </a>
          <a href="https://www.linkedin.com/in/rdwaller/">
            <LinkedInIcon />
            View my LinkedIn
          </a>
        </p>
      </section>

      <h2>About this shop</h2>
      <Placeholder>
        a note that R.D. Waller Hearing Solutions is Ryan's personal side
        project, not a company.
      </Placeholder>

      <p className={styles.business}>
        R.D. Waller Hearing Solutions is a business of R.D. Waller Enterprises,
        LLC.
      </p>
    </>
  );
}
