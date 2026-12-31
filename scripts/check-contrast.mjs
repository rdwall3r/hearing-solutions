// Checks WCAG 2.2 contrast for every color pairing the design system uses.
// Reads the hex values straight from tokens.css, so the file stays the single
// source of truth. Exits non-zero if any pairing fails.
//
//   npm run check:contrast

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const tokensPath = fileURLToPath(
  new URL("../src/design-system/tokens.css", import.meta.url),
);
const css = readFileSync(tokensPath, "utf8");

// Both themes are checked. Light: every declaration outside the dark-mode
// section. Dark: light, overridden by the :root[data-theme="dark"] block.
// The prefers-color-scheme copy of that block must match it exactly.
function declarations(text) {
  const map = new Map();
  for (const [, name, value] of text.matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    map.set(name, value.trim());
  }
  return map;
}
// Finds a rule's body by its selector. Quotes in the selector may be single
// or double, so reformatting tokens.css doesn't break the check.
function block(text, selector) {
  const pattern = new RegExp(
    selector
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/["']/g, "[\"']") + "\\s*\\{",
  );
  const match = pattern.exec(text);
  if (!match) throw new Error(`tokens.css: missing ${selector} {`);
  const start = match.index + match[0].length;
  return text.slice(start, text.indexOf("}", start));
}
const darkStart = css.indexOf("/* ---- Dark mode");
if (darkStart === -1) throw new Error("tokens.css: missing Dark mode section");
const darkCss = css.slice(darkStart);
const darkAttr = declarations(block(darkCss, ':root[data-theme="dark"]'));
const darkMedia = declarations(block(darkCss, ':root:not([data-theme="light"])'));
const drift = [...new Set([...darkAttr.keys(), ...darkMedia.keys()])].filter(
  (k) => darkAttr.get(k) !== darkMedia.get(k),
);
if (drift.length) {
  console.log(`FAIL  the two dark-mode blocks differ: ${drift.join(", ")}`);
  process.exit(1);
}

const themes = {
  light: declarations(css.slice(0, darkStart)),
};
themes.dark = new Map([...themes.light, ...darkAttr]);

let raw;
function resolve(name, seen = new Set()) {
  if (seen.has(name)) throw new Error(`Circular token: ${name}`);
  seen.add(name);
  const value = raw.get(name);
  if (!value) throw new Error(`Unknown token: ${name}`);
  const ref = value.match(/^var\((--[\w-]+)\)$/);
  if (ref) return resolve(ref[1], seen);
  if (!/^#[0-9a-f]{6}$/i.test(value)) {
    throw new Error(`${name} is not a 6-digit hex color: ${value}`);
  }
  return value;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum ratio, where it's used]
const TEXT = 4.5;
const UI = 3;
const pairs = [
  ["--color-text", "--color-bg", TEXT, "body text"],
  ["--color-text", "--color-surface", TEXT, "text on cards / footer"],
  ["--color-text", "--color-surface-strong", TEXT, "text on strong surface"],
  ["--color-text-muted", "--color-bg", TEXT, "secondary text"],
  ["--color-text-muted", "--color-surface", TEXT, "secondary text on cards"],
  ["--color-link", "--color-bg", TEXT, "links"],
  ["--color-link", "--color-surface", TEXT, "links on cards"],
  ["--color-link-hover", "--color-bg", TEXT, "hovered links"],
  ["--color-link-hover", "--color-surface", TEXT, "hovered links on cards"],
  ["--color-inline-link", "--color-bg", TEXT, "links in text"],
  ["--color-inline-link", "--color-surface", TEXT, "links in text on cards"],
  ["--color-inline-link", "--color-surface-strong", TEXT, "links in text on tinted panels"],
  ["--color-inline-link", "--color-hero-bg", TEXT, "links in text on stone bands"],
  ["--color-service-inline-link", "--color-service-bg", TEXT, "links in text on the services band"],
  ["--color-inline-link-hover", "--color-bg", TEXT, "hovered links in text"],
  ["--color-inline-link-hover", "--color-surface", TEXT, "hovered links in text on cards"],
  ["--color-inline-link-hover", "--color-surface-strong", TEXT, "hovered links in text on tinted panels"],
  ["--color-inline-link-hover", "--color-hero-bg", TEXT, "hovered links in text on stone bands"],
  ["--color-service-inline-link-hover", "--color-service-bg", TEXT, "hovered links in text on the services band"],
  ["--color-on-primary", "--color-primary", TEXT, "primary button"],
  ["--color-on-primary", "--color-primary-hover", TEXT, "primary button hover"],
  ["--color-on-accent", "--color-accent", TEXT, "accent button"],
  ["--color-on-accent", "--color-accent-hover", TEXT, "accent button hover"],
  ["--color-primary", "--color-bg", UI, "button edge vs page"],
  ["--color-primary", "--color-surface", UI, "button edge on cards"],
  ["--color-primary", "--color-service-bg", UI, "button edge on services panels"],
  ["--color-on-primary", "--color-primary", UI, "skip link"],
  ["--color-primary", "--color-surface", TEXT, "outline button text on cards"],
  ["--color-primary-hover", "--color-primary-tint", TEXT, "outline button hover"],
  ["--color-border", "--color-bg", UI, "form control border"],
  ["--color-border", "--color-surface", UI, "card border"],
  ["--color-border", "--color-field-bg", UI, "form control border on its fill"],
  ["--color-text", "--color-field-bg", TEXT, "text typed in form controls"],
  ["--color-primary", "--color-field-bg", TEXT, "Menu button text"],
  ["--color-focus", "--color-bg", UI, "focus ring"],
  ["--color-focus", "--color-surface", UI, "focus ring on cards"],
  ["--color-focus", "--color-error-bg", UI, "focus ring in error notice"],
  ["--color-error", "--color-bg", TEXT, "field error text"],
  ["--color-error", "--color-error-bg", TEXT, "error notice text"],
  ["--color-text", "--color-error-bg", TEXT, "body text in error notice"],
  ["--color-link", "--color-error-bg", TEXT, "links in error summary"],
  ["--color-success", "--color-success-bg", TEXT, "success notice"],
  ["--color-text", "--color-success-bg", TEXT, "body text in success notice"],
  ["--color-info", "--color-info-bg", TEXT, "info notice"],
  ["--color-text", "--color-info-bg", TEXT, "body text in info notice"],
  ["--color-warning", "--color-warning-bg", TEXT, "warning notice"],
  ["--color-text", "--color-warning-bg", TEXT, "body text in warning notice"],
  ["--color-service", "--color-service-bg", TEXT, "subheading on services panel"],
  ["--color-service", "--color-bg", TEXT, "subheading on page"],
  ["--color-service", "--color-surface", TEXT, "subheading on cards"],
  ["--color-text", "--color-service-bg", TEXT, "services body text"],
  ["--color-link", "--color-service-bg", TEXT, "links on services panels"],
  ["--color-link-hover", "--color-service-bg", TEXT, "hovered links on services panels"],
  ["--color-link-hover", "--color-surface-strong", TEXT, "hovered links on tinted panels"],
  ["--color-link", "--color-service-bg-hover", TEXT, "service link rows, focused"],
  ["--color-link-hover", "--color-service-bg-hover", TEXT, "service link rows, hovered"],
  ["--color-focus", "--color-service-bg-hover", UI, "focus ring on service link rows"],
  ["--color-tag", "--color-tag-bg", TEXT, "product card tags"],
  ["--color-service", "--color-bg", UI, "services bar vs page"],
  ["--color-header-edge", "--color-bg", UI, "line under the header"],
  ["--color-footer-text", "--color-footer-bg-hover", UI, "theme toggle icon, hovered"],
  ["--color-link", "--color-surface-strong", TEXT, "links on tinted panels"],
  ["--color-text-muted", "--color-surface-strong", TEXT, "secondary text on tinted panels"],
  ["--color-text-muted", "--color-service-bg", TEXT, "secondary text on services panels"],
  ["--color-focus", "--color-surface-strong", UI, "focus ring on tinted panels"],
  ["--color-focus", "--color-service-bg", UI, "focus ring on services panels"],
  // Stone bands (.hero in site.module.css remaps the roles to these)
  ["--color-hero-text", "--color-hero-bg", TEXT, "hero text, links, focus ring"],
  ["--color-hero-button", "--color-hero-bg", UI, "hero button edge"],
  ["--color-hero-on-button", "--color-hero-button", TEXT, "hero button"],
  ["--color-hero-on-button", "--color-hero-button-hover", TEXT, "hero button hover"],
  ["--color-hero-button-hover", "--color-hero-disc", TEXT, "hero outline button hover"],
  // Footer (Layout remaps the roles to these)
  ["--color-footer-text", "--color-footer-bg", TEXT, "footer text"],
  ["--color-footer-text-muted", "--color-footer-bg", TEXT, "secondary footer text"],
  ["--color-footer-link", "--color-footer-bg", TEXT, "footer links"],
  ["--color-footer-link-hover", "--color-footer-bg", TEXT, "hovered footer links"],
  ["--color-footer-focus", "--color-footer-bg", UI, "focus ring in footer"],
];

let failures = 0;
for (const [theme, values] of Object.entries(themes)) {
  raw = values;
  console.log(`\n${theme} theme`);
  for (const [fg, bg, min, use] of pairs) {
    const ratio = Math.max(
      ...fg.split("|").map((name) => contrast(resolve(name), resolve(bg))),
    );
    const ok = ratio >= min;
    if (!ok) failures++;
    console.log(
      `${ok ? "pass" : "FAIL"}  ${ratio.toFixed(2).padStart(5)}:1 (needs ${min})  ${fg} on ${bg}  — ${use}`,
    );
  }
}
console.log(failures ? `\n${failures} pairing(s) fail.` : "\nAll pairings pass.");
process.exit(failures ? 1 : 0);
