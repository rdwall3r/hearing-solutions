import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import {
  Button,
  Checkbox,
  FieldError,
  formatPrice,
  Notice,
  RadioGroup,
  Select,
  TextField,
  Textarea,
} from '~/design-system';
import {
  CONTACT_METHODS,
  estimatedTotal,
  FIELD_IDS,
  LIMITS,
  MAX_QUANTITY,
  needsAdults,
  ORDER_FIELDS,
  ORDER_KINDS,
  orderLines,
  QUESTION_TOPICS,
  quantityField,
  readOrder,
  STATES,
  validateOrder,
  type OrderErrors,
  type OrderInput,
  type OrderLine,
  type OrderProduct,
  type OrderResponse,
} from '~/lib/order';
import styles from './OrderForm.module.css';

// Cloudflare's public test key, which always passes. Set VITE_TURNSTILE_SITE_KEY
// for production (see README).
const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

const QUANTITIES = Array.from({ length: MAX_QUANTITY + 1 }, (_, n) => n);

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, string>) => string;
  reset: (widget?: string) => void;
  remove: (widget: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    onTurnstileLoad?: () => void;
  }
}

type Sent = {
  input: OrderInput;
  result: Extract<OrderResponse, { ok: true }>;
};

/**
 * One form for ordering products and for asking questions. The first choice
 * decides which parts show. Hidden parts are disabled, so they aren't sent,
 * but they keep what was typed in case the visitor switches back.
 *
 * Progressive enhancement:
 * - Without JavaScript the form posts straight to /api/order, which redirects
 *   to /order/thanks. (Turnstile itself needs JavaScript, so in practice a
 *   no-JS submission is rejected as spam. See README "Known limitations".)
 * - With JavaScript: we validate in the browser, show an error summary and
 *   move focus to it, then submit with fetch and show the confirmation here.
 */
export function OrderForm({ products }: { products: OrderProduct[] }) {
  const [errors, setErrors] = useState<OrderErrors>({});
  const [formError, setFormError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<Sent>();
  const [kind, setKind] = useState<string>('order');
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const [topic, setTopic] = useState('');
  // Native browser validation stays on until JavaScript takes over.
  const [enhanced, setEnhanced] = useState(false);
  // Bumped on every failed submit so focus moves even if errors are unchanged.
  const [attempt, setAttempt] = useState(0);

  const summaryRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const topics = [
    ...products.map((p) => ({ value: p.slug, label: p.title })),
    ...QUESTION_TOPICS,
  ];
  const available = products.filter((p) => p.inStock);
  const unavailable = products.filter((p) => !p.inStock);
  const ordering = kind === 'order';
  const lines = orderLines(quantities, products);

  useEffect(() => setEnhanced(true), []);

  // Links open the form ready to use: ?product=slug or ?for=question. This
  // runs after hydration because the pre-rendered HTML can't know the query
  // string, and again when a link to this page is used while on it.
  const { key, search, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // the skip link, not a new visit
    setSent(undefined);
    const params = new URLSearchParams(search);
    const slug = params.get('product') ?? '';
    if (products.some((p) => p.slug === slug && p.inStock)) {
      setKind('order');
      setQuantities((q) => ({ ...q, [slug]: q[slug] || '1' }));
    } else if (topics.some((t) => t.value === slug)) {
      setKind('question');
      setTopic(slug);
    } else if (params.get('for') === 'question') {
      setKind('question');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus();
  }, [attempt]);

  useEffect(() => {
    if (sent) confirmationRef.current?.focus();
  }, [sent]);

  function changeKind(next: string) {
    setKind(next);
    // The old errors may be about parts that are now hidden.
    setErrors({});
    setFormError(undefined);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const formData = new FormData(event.currentTarget);
    const input = readOrder(formData);
    const clientErrors = validateOrder(input, products);
    setFormError(undefined);

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setAttempt((n) => n + 1);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const result = (await response
        .json()
        .catch(() => null)) as OrderResponse | null;
      if (response.ok && result?.ok) {
        setSent({ input, result });
        setQuantities({});
        setSubmitting(false);
        return;
      }
      setErrors((result && !result.ok && result.errors) || {});
      setFormError(
        result && !result.ok && (result.formError || result.errors)
          ? result.formError
          : 'Sorry, something went wrong sending this form. Please try again.',
      );
    } catch {
      setFormError(
        "Your form couldn't be sent. Check your internet connection and try again.",
      );
    }
    window.turnstile?.reset();
    setSubmitting(false);
    setAttempt((n) => n + 1);
  }

  if (sent) {
    return (
      <Confirmation ref={confirmationRef} products={products} {...sent} />
    );
  }

  const errorList = ORDER_FIELDS.filter((f) => errors[f]);
  const hasProblems = errorList.length > 0 || formError;

  return (
    <form
      method="post"
      action="/api/order"
      noValidate={enhanced}
      onSubmit={handleSubmit}
      className={styles.form}
    >
      {hasProblems && (
        <Notice
          ref={summaryRef}
          tabIndex={-1}
          tone="error"
          title="There's a problem"
          headingLevel={2}
        >
          {formError && <p>{formError}</p>}
          {errorList.length > 0 && (
            <ul>
              {errorList.map((field) => (
                <li key={field}>
                  <a
                    href={`#${FIELD_IDS[field]}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(FIELD_IDS[field])?.focus();
                    }}
                  >
                    {errors[field]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Notice>
      )}

      {/* TODO(copy): review labels and hints. */}
      <RadioGroup
        id={FIELD_IDS.kind}
        name="kind"
        legend="What would you like to do?"
        options={[...ORDER_KINDS]}
        value={kind}
        onChange={changeKind}
        error={errors.kind}
        panels
      />
      <p>All fields are required unless marked “optional”.</p>

      <fieldset
        className={styles.part}
        hidden={!ordering}
        disabled={!ordering}
        aria-describedby={
          errors.quantities ? `${FIELD_IDS.quantities}-error` : undefined
        }
      >
        <legend>
          <h2>Products</h2>
        </legend>
        {errors.quantities && (
          <FieldError id={`${FIELD_IDS.quantities}-error`}>
            {errors.quantities}
          </FieldError>
        )}
        <ul role="list" className={`list-reset ${styles.products}`}>
          {available.map((p, index) => {
            const id =
              index === 0 ? FIELD_IDS.quantities : quantityField(p.slug);
            return (
              <li key={p.slug} className={styles.product}>
                <div>
                  <p className={styles.productName}>{p.title}</p>
                  <p>
                    {formatPrice(p.price)}
                    {p.otc && ' · OTC hearing aid'}
                  </p>
                </div>
                <Select
                  id={id}
                  name={quantityField(p.slug)}
                  className={styles.quantity}
                  label={
                    <>
                      Quantity
                      <span className="visually-hidden">, {p.title}</span>
                    </>
                  }
                  required={false}
                  options={QUANTITIES.map((n) => ({
                    value: `${n}`,
                    label: `${n}`,
                  }))}
                  value={quantities[p.slug] ?? '0'}
                  onChange={(e) =>
                    setQuantities((q) => ({ ...q, [p.slug]: e.target.value }))
                  }
                />
              </li>
            );
          })}
          {unavailable.map((p) => (
            <li key={p.slug} className={styles.product}>
              <div>
                <p className={styles.productName}>{p.title}</p>
                <p>{formatPrice(p.price)}</p>
              </div>
              <p>Out of stock</p>
            </li>
          ))}
        </ul>
        <div className={styles.total}>
          <p role="status">
            Estimated total:{' '}
            <strong>{formatPrice(estimatedTotal(lines))}</strong>
          </p>
          <p>Shipping and any sales tax are extra. Your invoice will show them.</p>
        </div>
        {needsAdults(lines) && (
          <Checkbox
            id={FIELD_IDS.adults}
            name="adults"
            value="yes"
            label="I am 18 or older, and so is the person who will use the hearing aids."
            error={errors.adults}
          />
        )}
      </fieldset>

      <h2>{ordering ? 'Your details' : 'Your question'}</h2>
      {!ordering && (
        <Select
          id={FIELD_IDS.product}
          name="product"
          label="Topic"
          optional
          emptyOption="General question"
          options={topics}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          error={errors.product}
        />
      )}
      <TextField
        id={FIELD_IDS.name}
        name="name"
        label="Your name"
        autoComplete="name"
        maxLength={LIMITS.name}
        error={errors.name}
      />
      <TextField
        id={FIELD_IDS.email}
        name="email"
        type="email"
        label="Email"
        hint={ordering ? "We'll send your invoice here." : undefined}
        autoComplete="email"
        spellCheck={false}
        maxLength={LIMITS.email}
        error={errors.email}
      />
      <TextField
        id={FIELD_IDS.phone}
        name="phone"
        type="tel"
        label="Phone"
        hint="Needed if you'd like a text or a call."
        optional
        autoComplete="tel"
        maxLength={LIMITS.phone}
        error={errors.phone}
      />

      <fieldset
        className={styles.part}
        hidden={!ordering}
        disabled={!ordering}
      >
        <legend>
          <h2>Mailing address</h2>
        </legend>
        <TextField
          id={FIELD_IDS.street}
          name="street"
          label="Street address or PO box"
          autoComplete="shipping address-line1"
          maxLength={LIMITS.street}
          error={errors.street}
        />
        <TextField
          id={FIELD_IDS.unit}
          name="unit"
          label="Apartment or unit"
          optional
          autoComplete="shipping address-line2"
          maxLength={LIMITS.unit}
          error={errors.unit}
        />
        <TextField
          id={FIELD_IDS.city}
          name="city"
          label="City"
          autoComplete="shipping address-level2"
          maxLength={LIMITS.city}
          error={errors.city}
        />
        <Select
          id={FIELD_IDS.state}
          name="state"
          label="State"
          autoComplete="shipping address-level1"
          emptyOption="Choose a state"
          options={STATES}
          defaultValue=""
          error={errors.state}
        />
        <TextField
          id={FIELD_IDS.zip}
          name="zip"
          label="ZIP code"
          inputMode="numeric"
          autoComplete="shipping postal-code"
          maxLength={LIMITS.zip}
          className={styles.zip}
          error={errors.zip}
        />
      </fieldset>

      {ordering && <h2>Anything else?</h2>}
      <Textarea
        id={FIELD_IDS.message}
        name="message"
        label="Message"
        hint="Please don't include health or hearing details here."
        optional={ordering}
        maxLength={LIMITS.message}
        error={errors.message}
      />
      <RadioGroup
        id={FIELD_IDS.contactMethod}
        name="contactMethod"
        legend={
          ordering
            ? 'How should Ryan reach you with questions about your order?'
            : 'How should Ryan get back to you?'
        }
        options={[...CONTACT_METHODS]}
        inline
        error={errors.contactMethod}
      />

      <Turnstile />

      {ordering && (
        <p>
          You won’t be charged now. We’ll check your order, then email you an
          invoice through Square.
        </p>
      )}
      <Button type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : ordering ? 'Send order' : 'Send message'}
      </Button>
    </form>
  );
}

let turnstileLoading: Promise<TurnstileApi> | undefined;

function loadTurnstile() {
  turnstileLoading ??= new Promise((resolve) => {
    window.onTurnstileLoad = () => resolve(window.turnstile!);
    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
    script.async = true;
    script.onerror = () => {
      script.remove();
      turnstileLoading = undefined; // try again next time the form shows
    };
    document.head.append(script);
  });
  return turnstileLoading;
}

/**
 * Cloudflare's spam check. It adds the token field that /api/order needs.
 *
 * Drawn from an effect rather than by Cloudflare's automatic mode, which looks
 * for the widget only once: it can run before React is ready, and it misses
 * forms that show up later, such as after following a link to this page.
 */
function Turnstile() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let widget: string | undefined;
    let gone = false;
    loadTurnstile().then((api) => {
      if (gone || !ref.current) return;
      widget = api.render(ref.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        // Only show the checkbox to visitors Cloudflare isn't sure about.
        appearance: 'interaction-only',
      });
    });
    return () => {
      gone = true;
      if (widget) window.turnstile?.remove(widget);
    };
  }, []);
  return <div ref={ref} className={styles.turnstile} />;
}

/** Replaces the form once it's sent. Gets focus, so it's read out. */
function Confirmation({
  ref,
  products,
  input,
  result,
}: Sent & { ref: React.Ref<HTMLDivElement>; products: OrderProduct[] }) {
  // TODO(copy): review the confirmation wording.
  if (input.kind !== 'order') {
    return (
      <Notice ref={ref} tabIndex={-1} tone="success" title="Message sent">
        <p>
          Thanks, {input.name}. Expect a response within 3 business days.
        </p>
      </Notice>
    );
  }
  const lines = orderLines(input.quantities, products);
  return (
    <Notice ref={ref} tabIndex={-1} tone="success" title="Order received">
      <p>
        Thanks, {input.name}. Your order number is{' '}
        <strong className={styles.orderNumber}>{result.orderNumber}</strong>.
      </p>
      <OrderSummary lines={lines} />
      <p>
        You haven’t been charged. Within 3 business days, expect an invoice
        through Square at {input.email}, or a question about your order.
      </p>
      <p>
        {result.confirmationSent
          ? 'We’ve emailed you a copy of this order.'
          : 'Please write down or print your order number.'}
      </p>
    </Notice>
  );
}

function OrderSummary({ lines }: { lines: OrderLine[] }) {
  return (
    <>
      <ul>
        {lines.map(({ product, quantity }) => (
          <li key={product.slug}>
            {quantity} × {product.title},{' '}
            {formatPrice(estimatedTotal([{ product, quantity }]))}
          </li>
        ))}
      </ul>
      <p>
        Estimated total: <strong>{formatPrice(estimatedTotal(lines))}</strong>,
        plus shipping and any sales tax.
      </p>
    </>
  );
}
