/**
 * POST /api/order: Cloudflare Pages Function for the order form, which takes
 * orders and questions. Nothing is charged here: Ryan sends an invoice through
 * Square after checking the order.
 *
 *   1. Validate the input (same rules as the browser: src/lib/order.ts)
 *   2. Verify the Cloudflare Turnstile token
 *   3. Email Ryan through an email API (see sendEmail)
 *   4. For an order, email the customer a copy with the order number
 *
 * Plain fetch, no SDKs. Responds with JSON when the browser asks for it
 * (the enhanced form), otherwise with a redirect or a small HTML page (no-JS).
 *
 * Environment variables (Pages → Settings → Variables and Secrets, or
 * .dev.vars locally; see README):
 *   TURNSTILE_SECRET_KEY  required
 *   EMAIL_API_URL         required unless EMAIL_DRY_RUN=true
 *   EMAIL_API_KEY         required unless EMAIL_DRY_RUN=true (secret)
 *   EMAIL_TO              where orders and questions go (Ryan's inbox)
 *   EMAIL_FROM            verified sender address at the email provider
 *   EMAIL_DRY_RUN         "true" logs the email instead of sending it
 */
import {
  CONTACT_METHODS,
  estimatedTotal,
  needsAdults,
  ORDER_PRODUCTS_PATH,
  orderLines,
  QUESTION_TOPICS,
  readOrder,
  validateOrder,
  type OrderInput,
  type OrderLine,
  type OrderProduct,
  type OrderResponse,
} from '../../src/lib/order';
import { formatPrice } from '../../src/design-system/utils';

interface Env {
  /** The site's static files. Cloudflare Pages provides this. */
  ASSETS: { fetch: (url: URL) => Promise<Response> };
  TURNSTILE_SECRET_KEY?: string;
  EMAIL_API_URL?: string;
  EMAIL_API_KEY?: string;
  EMAIL_TO?: string;
  EMAIL_FROM?: string;
  EMAIL_DRY_RUN?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const MAX_BODY_BYTES = 20_000;

const TRY_LATER =
  "Sorry, this form couldn't be sent right now. Please try again later.";

export async function onRequestPost({
  request,
  env,
}: PagesContext): Promise<Response> {
  const wantsJson = (request.headers.get('Accept') ?? '').includes(
    'application/json',
  );
  const fail = (status: number, body: Extract<OrderResponse, { ok: false }>) =>
    wantsJson ? json(status, body) : errorPage(status, body);

  const length = Number(request.headers.get('Content-Length') ?? 0);
  if (length > MAX_BODY_BYTES) {
    return fail(413, {
      ok: false,
      formError: 'That message is too long. Please shorten it.',
    });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, {
      ok: false,
      formError: "The form couldn't be read. Please try again.",
    });
  }

  // 1. Validate
  let products: OrderProduct[];
  try {
    products = await loadProducts(request, env);
  } catch (error) {
    console.error('order: products failed to load', error);
    return fail(502, { ok: false, formError: TRY_LATER });
  }
  const input = readOrder(form);
  const errors = validateOrder(input, products);
  if (Object.keys(errors).length > 0) return fail(400, { ok: false, errors });

  // 2. Turnstile
  const token = form.get('cf-turnstile-response');
  const ip = request.headers.get('CF-Connecting-IP') ?? undefined;
  const human = await verifyTurnstile(
    typeof token === 'string' ? token : '',
    ip,
    env,
  );
  if (!human) {
    return fail(400, {
      ok: false,
      formError:
        "We couldn't confirm you're not a spam bot. Please complete the check and try again.",
    });
  }

  // 3. Email Ryan. If this fails, the order never arrived, so say so.
  const order =
    input.kind === 'order'
      ? {
          number: newOrderNumber(),
          lines: orderLines(input.quantities, products),
        }
      : undefined;
  try {
    await sendEmail(
      order ? orderEmail(input, order) : questionEmail(input, products),
      env,
    );
  } catch (error) {
    console.error('order: email failed', error);
    return fail(502, { ok: false, formError: TRY_LATER });
  }

  // 4. Email the customer. If this fails, Ryan still has the order, and the
  // page asks the customer to write down the number instead.
  let confirmationSent = false;
  if (order) {
    try {
      await sendEmail(customerEmail(input, order), env);
      confirmationSent = true;
    } catch (error) {
      console.error('order: confirmation email failed', error);
    }
  }

  return wantsJson
    ? json(
        200,
        order
          ? { ok: true, orderNumber: order.number, confirmationSent }
          : { ok: true },
      )
    : Response.redirect(new URL('/order/thanks', request.url).href, 303);
}

// ---- Orders ----------------------------------------------------------------

/** Prices come from the site's own files, never from the browser. */
async function loadProducts(
  request: Request,
  env: Env,
): Promise<OrderProduct[]> {
  const res = await env.ASSETS.fetch(new URL(ORDER_PRODUCTS_PATH, request.url));
  if (!res.ok) throw new Error(`${ORDER_PRODUCTS_PATH}: ${res.status}`);
  return res.json();
}

interface Order {
  number: string;
  lines: OrderLine[];
}

/**
 * The date in Kansas City, then four random digits: 261229-4821. Only digits,
 * because letters like B, D and P are hard to tell apart over the phone.
 */
function newOrderNumber(): string {
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: '2-digit',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date())
    .replace(/\D/g, '');
  const random = crypto.getRandomValues(new Uint32Array(1))[0] % 10_000;
  return `${date}-${String(random).padStart(4, '0')}`;
}

// ---- Turnstile -------------------------------------------------------------

async function verifyTurnstile(
  token: string,
  ip: string | undefined,
  env: Env,
): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error('order: TURNSTILE_SECRET_KEY is not set');
    return false; // fail closed
  }
  if (!token) return false;

  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);

  try {
    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body,
      },
    );
    const outcome = (await res.json()) as { success?: boolean };
    return outcome.success === true;
  } catch (error) {
    console.error('order: Turnstile verification failed', error);
    return false;
  }
}

// ---- Email -----------------------------------------------------------------

interface Email {
  to: 'ryan' | { customer: string };
  subject: string;
  text: string;
  /** Where a reply goes. Defaults to Ryan. */
  replyTo?: string;
}

function contactLines(input: OrderInput): string[] {
  const method =
    CONTACT_METHODS.find((m) => m.value === input.contactMethod)?.label ??
    input.contactMethod;
  return [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone || '(not given)'}`,
    `Preferred contact: ${method}`,
  ];
}

function productLines({ lines }: Order): string[] {
  return [
    ...lines.map(
      ({ product, quantity }) =>
        `${quantity} x ${product.title} at ${formatPrice(product.price)}`,
    ),
    `Estimated total: ${formatPrice(estimatedTotal(lines))}, plus shipping and any sales tax`,
  ];
}

function orderEmail(input: OrderInput, order: Order): Email {
  return {
    to: 'ryan',
    replyTo: input.email,
    subject: `Order ${order.number} from ${input.name}`,
    text: [
      `Order ${order.number}`,
      '',
      ...productLines(order),
      ...(needsAdults(order.lines)
        ? ['Confirmed: buyer and user are 18 or older']
        : []),
      '',
      ...contactLines(input),
      '',
      'Mail to:',
      input.name,
      input.street,
      ...(input.unit ? [input.unit] : []),
      `${input.city}, ${input.state} ${input.zip}`,
      '',
      `Message: ${input.message || '(none)'}`,
      '',
      'Next: check stock and shipping, then send a Square invoice with this order number in its title.',
    ].join('\n'),
  };
}

function questionEmail(input: OrderInput, products: OrderProduct[]): Email {
  const topic =
    products.find((p) => p.slug === input.product)?.title ??
    QUESTION_TOPICS.find((t) => t.value === input.product)?.label ??
    'General question';
  return {
    to: 'ryan',
    replyTo: input.email,
    subject: `Website question from ${input.name}`,
    text: [
      ...contactLines(input),
      `Topic: ${topic}`,
      '',
      input.message,
    ].join('\n'),
  };
}

/**
 * Repeats nothing the visitor typed. Anyone can enter someone else's address
 * here, so their own words would let spammers send mail in Ryan's name.
 */
function customerEmail(input: OrderInput, order: Order): Email {
  // TODO(copy): review the wording.
  return {
    to: { customer: input.email },
    subject: `We received your order ${order.number}`,
    text: [
      'Thank you for your order with R.D. Waller Hearing Solutions.',
      '',
      `Order number: ${order.number}`,
      '',
      ...productLines(order),
      '',
      "You haven't been charged. Within 3 business days, expect an invoice through Square, or a question about your order.",
      '',
      'To change or cancel this order, reply to this email. If you did not place it, you can ignore this email.',
    ].join('\n'),
  };
}

async function sendEmail(email: Email, env: Env): Promise<void> {
  // Strip line breaks so user input can't add email headers.
  const subject = email.subject.replace(/[\r\n]+/g, ' ');
  const { text } = email;

  if (env.EMAIL_DRY_RUN === 'true') {
    console.log(
      `order: EMAIL_DRY_RUN, not sending.\nTo: ${email.to === 'ryan' ? 'Ryan' : email.to.customer}\nSubject: ${subject}\n${text}`,
    );
    return;
  }

  if (
    !env.EMAIL_API_URL ||
    !env.EMAIL_API_KEY ||
    !env.EMAIL_TO ||
    !env.EMAIL_FROM
  ) {
    throw new Error(
      'Email is not configured (EMAIL_API_URL, EMAIL_API_KEY, EMAIL_TO, EMAIL_FROM)',
    );
  }

  // TODO(email): adjust the request to match your email provider's API.
  // This shape (Bearer token + JSON with from/to/subject/text/reply_to) is
  // Resend's. Field names differ between providers. Check their docs.
  const res = await fetch(env.EMAIL_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.EMAIL_API_KEY}`,
      'Content-Type': 'application/json',
      // Some email APIs refuse requests without one, and Workers don't add it.
      'User-Agent': 'hearing-solutions-site',
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: [email.to === 'ryan' ? env.EMAIL_TO : email.to.customer],
      reply_to: email.replyTo ?? env.EMAIL_TO,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    throw new Error(
      `Email API responded ${res.status}: ${await res.text().catch(() => '')}`,
    );
  }
}

// ---- Responses -------------------------------------------------------------

function json(status: number, body: OrderResponse): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

/** Minimal accessible error page for no-JavaScript submissions. */
function errorPage(
  status: number,
  body: Extract<OrderResponse, { ok: false }>,
): Response {
  const items = [body.formError, ...Object.values(body.errors ?? {})].filter(
    Boolean,
  ) as string[];
  const html = `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>There's a problem | R.D. Waller Hearing Solutions</title>
<style>body{font:125%/1.6 system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem;color:#2b2622;background:#fdfaf3}a{color:#2a4763}</style>
</head>
<body>
<main>
<h1>There's a problem</h1>
<ul>${items.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
<p><a href="/order">Go back to the form</a> (use your browser's Back button to keep what you typed).</p>
</main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
