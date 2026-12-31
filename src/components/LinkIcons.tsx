import styles from './LinkIcons.module.css';

// Small icons that go before a link's text. They are decorative: the link needs
// its own words.
//
// Copied unchanged from the official Font Awesome Free 7.3.1 files (solid
// file-lines and brands linkedin). The icons are licensed CC BY 4.0, which asks
// for credit, so NOTICE is written into the page's HTML with each icon. JSX
// would drop a comment, hence dangerouslySetInnerHTML.
const NOTICE =
  '<!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. -->';

const FILE_LINES =
  '<path fill="currentColor" d="M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/>';
const LINKEDIN =
  '<path fill="currentColor" d="M416 32L31.9 32C14.3 32 0 46.5 0 64.3L0 447.7C0 465.5 14.3 480 31.9 480L416 480c17.6 0 32-14.5 32-32.3l0-383.4C448 46.5 433.6 32 416 32zM135.4 416l-66.4 0 0-213.8 66.5 0 0 213.8-.1 0zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77zM384.3 416l-66.4 0 0-104c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9l0 105.8-66.4 0 0-213.8 63.7 0 0 29.2 .9 0c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9l0 117.2z"/>';

function Icon({ viewBox, path }: { viewBox: string; path: string }) {
  return (
    <svg
      className={styles.icon}
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: NOTICE + path }}
    />
  );
}

export function FileIcon() {
  return <Icon viewBox="0 0 384 512" path={FILE_LINES} />;
}

export function LinkedInIcon() {
  return <Icon viewBox="0 0 448 512" path={LINKEDIN} />;
}
