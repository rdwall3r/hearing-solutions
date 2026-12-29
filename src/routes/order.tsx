import type { Route } from './+types/order';
import { OrderForm } from '~/components/OrderForm';
import { Placeholder } from '~/components/Placeholder';
import { getOrderProducts } from '~/lib/products.server';
import { pageMeta } from '~/lib/site';
import site from '~/styles/site.module.css';

export function loader() {
  return { products: getOrderProducts() };
}

export function meta({}: Route.MetaArgs) {
  return pageMeta(
    'Order or ask a question',
    'TODO(copy): order page meta description',
  );
}

export default function Order({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className={`${site.band} ${site.hero}`}>
        <div className={site.bandInner}>
          <h1>Order or ask a question</h1>
          <p className={site.lede}>
            One form covers both. You pay later, by invoice.
          </p>
        </div>
      </div>
      <div className={`${site.section} ${site.formLayout}`}>
        <div>
          <OrderForm products={loaderData.products} />
        </div>
        <aside className={site.panel} aria-labelledby="next-heading">
          <h2 id="next-heading">What happens next</h2>
          <h3>If you order</h3>
          <ol>
            <li>We check that everything is in stock and add shipping.</li>
            <li>
              Within three business days, you get an invoice by email. It comes
              through Square, the payment service we use.
            </li>
            <li>You pay the invoice online, and we mail your order.</li>
          </ol>
          <Placeholder>shipping cost, delivery time, and returns.</Placeholder>
          <h3>If you ask a question</h3>
          <p>
            Expect a response within three business days by text, email, or
            phone. You choose.
          </p>
        </aside>
      </div>
    </>
  );
}
