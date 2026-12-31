import { useEffect, useRef } from 'react';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from 'react-router';

import type { Route } from './+types/root';
import './design-system/tokens.css';
import './design-system/base.css';
import {
  Layout as SiteLayout,
  Link,
  themeScript,
  type NavItem,
} from '~/design-system';
import { Placeholder } from '~/components/Placeholder';
import { QUESTION_PATH } from '~/lib/order';
import { SITE } from '~/lib/site';
import site from '~/styles/site.module.css';

export const links: Route.LinksFunction = () => [
  // Favicons: browsers that support SVG use favicon.svg; others fall back to
  // favicon.ico.
  // sizes="32x32" stops Chrome from choosing the .ico over the SVG.
  { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  // Home-screen icon for iPhone and iPad.
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  // Gelasio Bold is for the site name on devices without Georgia (it has the
  // same letter widths). Browsers that have Georgia never download it.
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800&family=Gelasio:wght@700&display=swap',
  },
];

const NAV: NavItem[] = [
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/order', label: 'Order or ask', action: true },
];

/** The HTML document. Shared by every page, including error pages. */
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: themeScript may set data-theme on <html>
    // before React hydrates.
    <html lang="en-US" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Applies a saved light/dark choice before the page draws. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

const FOOTER_NAV: NavItem[] = [
  { to: '/about', label: 'About' },
  { to: QUESTION_PATH, label: 'Contact' },
  { to: '/accessibility', label: 'Accessibility' },
];

function SiteFooter() {
  return (
    <nav aria-label="Footer">
      <ul role="list" className={`list-reset ${site.footerNav}`}>
        {FOOTER_NAV.map(({ to, label }) => (
          <li key={to}>
            {/* NavLink sets aria-current="page" on the current page's link. */}
            <NavLink to={to} data-label={label}>
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <SiteLayout
      siteName={SITE.name}
      nav={NAV}
      footer={<SiteFooter />}
      // The year is set each time the site is built.
      footerNote={`© ${new Date().getFullYear()} R.D. Waller Enterprises, LLC`}
    >
      {children}
    </SiteLayout>
  );
}

/**
 * After a client-side navigation, move focus to <main> so screen reader and
 * keyboard users start at the new page's content (like a full page load).
 * If the link goes to a section of the new page (/services#hearing-tests),
 * focus that section's heading instead.
 * Skipped on first load and for same-page #hash links.
 */
function useFocusMainOnNavigate() {
  const location = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const target =
      findSectionHeading(location.hash) ?? document.getElementById('main');
    target?.focus({ preventScroll: true });
  }, [location.pathname]);
}

/** The heading of the section a #hash points to, made focusable by script. */
function findSectionHeading(hash: string) {
  const section = hash && document.getElementById(hash.slice(1));
  if (!section) return null;
  const heading = section.querySelector<HTMLElement>('h1, h2, h3, h4') ?? section;
  heading.tabIndex = -1;
  return heading;
}

export default function App() {
  useFocusMainOnNavigate();
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = 'Something went wrong';
  let details = "Sorry, this page couldn't be loaded. Please try again later.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error) && error.status === 404) {
    title = 'Page not found';
    details = "Sorry, there's no page at this address.";
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <Shell>
      <title>{`${title} | ${SITE.name}`}</title>
      <h1>{title}</h1>
      <p>{details}</p>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
      {stack && (
        <pre style={{ overflowX: 'auto' }}>
          <code>{stack}</code>
        </pre>
      )}
    </Shell>
  );
}
