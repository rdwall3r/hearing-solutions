import type { Route } from "./+types/products";
import { Link, ProductCard } from "~/design-system";
import { Placeholder } from "~/components/Placeholder";
import { CATEGORIES } from "~/lib/categories";
import { getProductsInCategory, productPath } from "~/lib/products.server";
import { pageMeta } from "~/lib/site";
import site from "~/styles/site.module.css";

export function loader() {
  return {
    groups: CATEGORIES.map((category) => ({
      category,
      products: getProductsInCategory(category.slug).map((p) => ({
        ...p,
        path: productPath(p),
      })),
    })),
  };
}

export function meta({}: Route.MetaArgs) {
  return pageMeta("Products", "TODO(copy): products page meta description");
}

export default function Products({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <div className={`${site.band} ${site.hero}`}>
        <div className={site.bandInner}>
          <h1>Products</h1>
          <Placeholder>
            intro to the shop: mail order, shipping area, how ordering works.
          </Placeholder>
          <nav aria-label="Product categories">
            <ul role="list" className={`list-reset ${site.jumpLinks}`}>
              {loaderData.groups.map(({ category }) => (
                <li key={category.slug}>
                  <a href={`#cat-${category.slug}`}>{category.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {loaderData.groups.map(({ category, products }) => (
        <section
          key={category.slug}
          className={site.ruledSection}
          aria-labelledby={`cat-${category.slug}`}
        >
          <h2 id={`cat-${category.slug}`}>
            <Link to={`/products/${category.slug}`}>{category.label}</Link>
          </h2>
          {products.length > 0 ? (
            <ul role="list" className={`list-reset ${site.grid}`}>
              {products.map((p) => (
                <li key={p.slug}>
                  <ProductCard
                    title={p.title}
                    brand={p.brand}
                    to={p.path}
                    price={p.price}
                    inStock={p.inStock}
                    otc={p.otc}
                    imageSrc={p.images[0]?.src}
                    summary={p.summary}
                    headingLevel={3}
                  />
                </li>
              ))}
            </ul>
          ) : category.slug === "auracast-hearing-loops" ? (
            <div>
              <p>{category.description}</p>
              <p>
                <Link to={`/products/${category.slug}`}>
                  How they work, for individuals and organizations
                </Link>
              </p>
            </div>
          ) : (
            <p>No products in this category yet.</p>
          )}
        </section>
      ))}
    </>
  );
}
