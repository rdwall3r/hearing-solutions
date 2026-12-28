import type { Route } from "./+types/services";
import { Link, Subheading } from "~/design-system";
import { RemoteVisitArt } from "~/components/Illustrations";
import { Placeholder } from "~/components/Placeholder";
import { LOCAL_SERVICE_VALUE, REMOTE_SERVICE_VALUE } from "~/lib/order";
import { SERVICES } from "~/lib/services";
import { pageMeta, SITE } from "~/lib/site";
import site from "~/styles/site.module.css";

export function meta({}: Route.MetaArgs) {
  return pageMeta("Services", "TODO(copy): services meta description");
}

export default function Services() {
  return (
    <>
      <div className={`${site.band} ${site.serviceBand}`}>
        <div className={site.bandInner}>
          <h1>Services</h1>
          <p className={site.lede}>
            In person in {SITE.location}, or remotely. By appointment.
          </p>
        </div>
      </div>

      <section className={site.section} aria-labelledby="in-person-heading">
        <h2 id="in-person-heading">In person in {SITE.location}</h2>
        <Placeholder>where appointments happen, when, and how they work.</Placeholder>
        <ul role="list" className={`list-reset ${site.serviceList}`}>
          {SERVICES.map((s) => (
            <li key={s.id} id={s.id}>
              <h3>{s.title}</h3>
              <Placeholder>what this service includes, how long it takes, and the cost.</Placeholder>
            </li>
          ))}
        </ul>
        <p className={site.actions}>
          <Link to={`/order?product=${LOCAL_SERVICE_VALUE}`} variant="button">
            Ask about an in-person visit
          </Link>
        </p>
      </section>

      <section id="remote" className={`${site.band} ${site.tintBand}`} aria-labelledby="remote-heading">
        <div className={`${site.bandInner} ${site.split}`}>
          <div>
            <h2 id="remote-heading">Remotely</h2>
            <Subheading>By appointment.</Subheading>
            <Placeholder>what a remote visit includes and who it is for.</Placeholder>
            <Placeholder>what the person needs, how long it takes, and the cost.</Placeholder>
            <p className={site.actions}>
              <Link to={`/order?product=${REMOTE_SERVICE_VALUE}`} variant="button">
                Ask about a remote visit
              </Link>
            </p>
          </div>
          <RemoteVisitArt />
        </div>
      </section>

      <section className={site.section} aria-labelledby="booking-heading">
        <h2 id="booking-heading">Booking an appointment</h2>
        <Placeholder>how to book (form, phone, or text) and any scheduling notes.</Placeholder>
      </section>
    </>
  );
}
