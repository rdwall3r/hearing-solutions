/**
 * Product categories. The slug is the URL segment (/products/:category) and
 * must match the `category` field in product files.
 *
 * Labels are short navigation names. Descriptions are placeholders for Ryan.
 */
export const CATEGORIES = [
  {
    slug: "otc-hearing-aids",
    label: "OTC hearing aids",
    description: "TODO(copy): one or two sentences about OTC hearing aids.",
  },
  {
    slug: "assistive-listening",
    label: "Assistive listening",
    description: "TODO(copy): one or two sentences about assistive listening devices.",
  },
  {
    // Has its own page content: src/components/AuracastAndLoops.tsx
    slug: "auracast-hearing-loops",
    label: "Auracast and hearing loops",
    description:
      "Both send sound from a TV, a stage, or a service counter straight to your hearing aids or listening device, so you hear more of it and less of the room.",
  },
  {
    slug: "alerting",
    label: "Alerting devices",
    description: "TODO(copy): one or two sentences about alerting devices.",
  },
  {
    slug: "hearing-protection",
    label: "Hearing protection",
    description: "TODO(copy): one or two sentences about hearing protection.",
  },
  {
    slug: "accessories",
    label: "Accessories",
    description: "TODO(copy): one or two sentences about accessories.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
export type Category = (typeof CATEGORIES)[number];

export function getCategory(slug: string | undefined): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function isCategorySlug(value: unknown): value is CategorySlug {
  return typeof value === "string" && CATEGORIES.some((c) => c.slug === value);
}
