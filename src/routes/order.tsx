import type { Route } from './+types/order';
import { OrderForm } from '~/components/OrderForm';
import { Placeholder } from '~/components/Placeholder';
import { getAllProducts } from '~/lib/products.server';
import { pageMeta } from '~/lib/site';
import site from '~/styles/site.module.css';

export function loader() {
  return {
    products: getAllProducts().map((p) => ({ value: p.slug, label: p.title })),
  };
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
            One short form covers both. Nothing is charged online.
          </p>
        </div>
      </div>
      <div className={`${site.section} ${site.formLayout}`}>
        <div>
          <p>All fields are required unless marked “optional”.</p>
          <OrderForm products={loaderData.products} />
        </div>
        <aside className={site.panel} aria-labelledby="next-heading">
          <h2 id="next-heading">What happens next</h2>
          <p>
            Expect a response within three business days by text, email, or
            phone. You choose.
          </p>
          <Placeholder>how payment and shipping work.</Placeholder>
        </aside>
      </div>
    </>
  );
}
