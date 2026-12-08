import type { Route } from './+types/about';
import { Placeholder } from '~/components/Placeholder';
import { pageMeta, SITE } from '~/lib/site';
import styles from './about.module.css';

export function meta({}: Route.MetaArgs) {
  return pageMeta('About', 'TODO(copy): about page meta description');
}

export default function About() {
  return (
    <>
      <h1>About</h1>
      <Placeholder>
        a note that R.D. Waller Hearing Solutions is Ryan's personal side
        project, not a company.
      </Placeholder>
      <h2>Background</h2>
      <p>
        I am a licensed hearing instrument specialist and software developer
        specializing in digital accessibility. Here is a list of the credentials
        I have earned over the years:
      </p>
      <dl>
        <dt>Bachelor of Health Science in Communication Science & Disorders</dt>
        <dd>University of Missouri</dd>
        <dt>Missouri Hearing Instrument Specialist License</dt>
        <dd>State of Missouri</dd>
        <dt>Board Certified Hearing Instrument Specialist</dt>
        <dd>National Board of Certification in Hearing Instrument Sciences</dd>
        <dt>Certified Professional in Accessibility Core Competencies</dt>
        <dd>International Association of Accessibility Professionals</dd>
      </dl>
      <p className={styles.cvLinks}>
        <a href="https://rdwaller.net/assets/documents/ryan_waller_resume_public.pdf">
          View my resume
        </a>
        <a href="https://www.linkedin.com/in/rdwaller/">View my LinkedIn</a>
      </p>
      <h2>License</h2>
      <dl className={styles.credentialsList}>
        <dt>Licensed as</dt>
        <dd>Hearing instrument specialist, State of Missouri</dd>
        <dt>License number</dt>
        <dd>{SITE.licenseNumber}</dd>
        <dt>Location</dt>
        <dd>{SITE.location}</dd>
      </dl>
      <Placeholder>
        how to verify the license (link to the state lookup).
      </Placeholder>
    </>
  );
}
