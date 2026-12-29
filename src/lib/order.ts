/**
 * Order form: field names, validation, totals, and error messages. The form
 * has two uses (see ORDER_KINDS): ordering products, and asking a question.
 *
 * Shared by the browser (src/components/OrderForm.tsx) and the Cloudflare
 * Pages Function (functions/api/order.ts), so both always agree.
 * Keep this file free of browser-only and Node-only APIs.
 *
 * Nothing is charged on the site. Ryan checks each order, then sends an
 * invoice through Square.
 *
 * Privacy: this form intentionally collects NO health or hearing
 * information. Don't add fields for it.
 */

export const ORDER_KINDS = [
  {
    value: "order",
    label: "Place an order",
    description: "Choose products and get an invoice by email.",
  },
  {
    value: "question",
    label: "Ask a question",
    description: "About a product, a service, or anything else.",
  },
] as const;

export type OrderKind = (typeof ORDER_KINDS)[number]["value"];

/** Opens the form ready for a question instead of an order. */
export const QUESTION_PATH = "/order?for=question";

export const CONTACT_METHODS = [
  { value: "text", label: "Text message" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
] as const;

export type ContactMethod = (typeof CONTACT_METHODS)[number]["value"];

/** Topic for "I'm asking about a local service". */
export const LOCAL_SERVICE_VALUE = "local-service";
/** Topic for "I'm asking about a remote service". */
export const REMOTE_SERVICE_VALUE = "remote-service";
/** Topics for "I'm asking about Auracast or hearing loops". */
export const LOOPS_PERSONAL_VALUE = "auracast-or-loops-for-myself";
export const LOOPS_ORGANIZATION_VALUE = "auracast-or-loops-for-an-organization";

/** Topics a question can be about, besides the products themselves. */
export const QUESTION_TOPICS = [
  { value: LOOPS_PERSONAL_VALUE, label: "Auracast or loops, for myself" },
  { value: LOOPS_ORGANIZATION_VALUE, label: "Auracast or loops, for an organization" },
  { value: LOCAL_SERVICE_VALUE, label: "A local service (by appointment)" },
  { value: REMOTE_SERVICE_VALUE, label: "A remote service (by appointment)" },
];

/** What the form needs to know about a product. */
export interface OrderProduct {
  slug: string;
  title: string;
  price: number;
  inStock: boolean;
  otc: boolean;
}

/** Every product, as JSON. The Pages Function reads prices from here. */
export const ORDER_PRODUCTS_PATH = "/order-products.json";

/** Most of one product in one order. */
export const MAX_QUANTITY = 10;

/** Name of a product's quantity field. */
export const quantityField = (slug: string) => `quantity-${slug}`;

export interface OrderInput {
  kind: string;
  /** Slug → quantity as typed, for every product with a quantity above zero. */
  quantities: Record<string, string>;
  adults: string;
  /** What a question is about: a product slug or one of QUESTION_TOPICS. */
  product: string;
  name: string;
  email: string;
  phone: string;
  street: string;
  unit: string;
  city: string;
  state: string;
  zip: string;
  message: string;
  contactMethod: string;
}

export type OrderField = keyof OrderInput;
export type OrderErrors = Partial<Record<OrderField, string>>;

/** Fields in on-screen order. The error summary lists errors in this order. */
export const ORDER_FIELDS: OrderField[] = [
  "kind",
  "quantities",
  "adults",
  "product",
  "name",
  "email",
  "phone",
  "street",
  "unit",
  "city",
  "state",
  "zip",
  "message",
  "contactMethod",
];

/** DOM id for each field, so the error summary can link to it. */
export const FIELD_IDS: Record<OrderField, string> = {
  kind: "order-kind",
  quantities: "order-quantities", // the first product's quantity
  adults: "order-adults",
  product: "order-product",
  name: "order-name",
  email: "order-email",
  phone: "order-phone",
  street: "order-street",
  unit: "order-unit",
  city: "order-city",
  state: "order-state",
  zip: "order-zip",
  message: "order-message",
  contactMethod: "order-contact-method",
};

export const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  product: 120,
  street: 120,
  unit: 60,
  city: 80,
  zip: 10,
  message: 3000,
} as const;

/** TODO(shipping): assumes mail orders go to the 50 states and DC only. */
export const STATES = (
  "AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|" +
  "DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|" +
  "IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|" +
  "MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|" +
  "NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|" +
  "NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|" +
  "RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|" +
  "VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming"
)
  .split("|")
  .map((s) => ({ value: s.slice(0, 2), label: s.slice(3) }));

export function readOrder(form: FormData): OrderInput {
  const get = (key: string) => {
    const v = form.get(key);
    return typeof v === "string" ? v.trim() : "";
  };
  const quantities: Record<string, string> = {};
  const prefix = quantityField("");
  for (const key of new Set(form.keys())) {
    const value = get(key);
    if (key.startsWith(prefix) && value && value !== "0")
      quantities[key.slice(prefix.length)] = value;
  }
  return {
    kind: get("kind"),
    quantities,
    adults: get("adults"),
    product: get("product"),
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    street: get("street"),
    unit: get("unit"),
    city: get("city"),
    state: get("state"),
    zip: get("zip"),
    message: get("message"),
    contactMethod: get("contactMethod"),
  };
}

export interface OrderLine {
  product: OrderProduct;
  quantity: number;
}

/** The products ordered, in the order the form lists them. */
export function orderLines(
  quantities: Record<string, string>,
  products: OrderProduct[],
): OrderLine[] {
  return products
    .filter((p) => Object.hasOwn(quantities, p.slug))
    .map((product) => ({ product, quantity: Number(quantities[product.slug]) }))
    .filter(({ quantity }) => quantity > 0);
}

/** Dollars. Added up in cents, so 3 × 59.95 is exactly 179.85. */
export function estimatedTotal(lines: OrderLine[]): number {
  return (
    lines.reduce((sum, l) => sum + Math.round(l.product.price * 100) * l.quantity, 0) / 100
  );
}

export const needsAdults = (lines: OrderLine[]) => lines.some((l) => l.product.otc);

// TODO(copy): review the wording of these error messages.
export function validateOrder(input: OrderInput, products: OrderProduct[]): OrderErrors {
  const errors: OrderErrors = {};

  if (input.kind === "order") validateProducts(input, products, errors);
  else if (input.kind !== "question") errors.kind = "Choose what you'd like to do.";

  if (!input.name) errors.name = "Enter your name.";
  else if (input.name.length > LIMITS.name)
    errors.name = `Name must be ${LIMITS.name} characters or fewer.`;

  if (!input.email) errors.email = "Enter your email address.";
  else if (input.email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email))
    errors.email = "Enter an email address like name@example.com.";

  const wantsPhone = input.contactMethod === "text" || input.contactMethod === "phone";
  const digits = input.phone.replace(/\D/g, "");
  if (!input.phone && wantsPhone)
    errors.phone = "Enter a phone number so Ryan can text or call you.";
  else if (input.phone && (digits.length < 10 || input.phone.length > LIMITS.phone))
    errors.phone = "Enter a phone number with area code, like 816-555-0123.";

  if (input.kind === "question") {
    if (input.product.length > LIMITS.product) errors.product = "Choose a topic from the list.";
    if (!input.message) errors.message = "Enter a message.";
  }
  if (input.message.length > LIMITS.message)
    errors.message = `Message must be ${LIMITS.message} characters or fewer.`;

  if (!CONTACT_METHODS.some((m) => m.value === input.contactMethod))
    errors.contactMethod = "Choose how you'd like Ryan to get back to you.";

  return errors;
}

function validateProducts(input: OrderInput, products: OrderProduct[], errors: OrderErrors) {
  const entries = Object.entries(input.quantities);
  const lines = orderLines(input.quantities, products);
  if (entries.length === 0) errors.quantities = "Choose a quantity for at least one product.";
  else if (entries.some(([, q]) => !/^[1-9]\d?$/.test(q) || Number(q) > MAX_QUANTITY))
    errors.quantities = `Choose a quantity from 1 to ${MAX_QUANTITY} for each product.`;
  else if (entries.some(([slug]) => !products.some((p) => p.slug === slug && p.inStock)))
    errors.quantities =
      "A product you chose is no longer available. Reload the page to see what's in stock.";
  // OTC hearing aids can't be sold to or for anyone under 18: 21 CFR 800.30(g).
  if (needsAdults(lines) && input.adults !== "yes")
    errors.adults = "Confirm that you and the person who will use the hearing aids are 18 or older.";

  if (!input.street) errors.street = "Enter your street address or PO box.";
  else if (input.street.length > LIMITS.street)
    errors.street = `Street address must be ${LIMITS.street} characters or fewer.`;
  if (input.unit.length > LIMITS.unit)
    errors.unit = `Apartment or unit must be ${LIMITS.unit} characters or fewer.`;
  if (!input.city) errors.city = "Enter your city.";
  else if (input.city.length > LIMITS.city)
    errors.city = `City must be ${LIMITS.city} characters or fewer.`;
  if (!STATES.some((s) => s.value === input.state)) errors.state = "Choose your state.";
  if (!/^\d{5}(-?\d{4})?$/.test(input.zip)) errors.zip = "Enter a ZIP code like 64152.";
}

/** JSON shape returned by /api/order. */
export type OrderResponse =
  | {
      ok: true;
      /** Orders only. */
      orderNumber?: string;
      /** Whether the customer was emailed a copy of the order. */
      confirmationSent?: boolean;
    }
  | { ok: false; errors?: OrderErrors; formError?: string };
