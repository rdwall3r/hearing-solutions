import { useSyncExternalStore } from "react";
import { useSearchParams, type ShouldRevalidateFunctionArgs } from "react-router";
import type { Route } from "./+types/products";
import { Link, ProductCard } from "~/design-system";
import { CategoryFilter } from "~/components/CategoryFilter";
import { Placeholder } from "~/components/Placeholder";
import { CATEGORIES, getCategory } from "~/lib/categories";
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

/** Picking a category only changes the URL, so there's nothing new to load. */
export function shouldRevalidate({
  currentUrl,
  nextUrl,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  return currentUrl.pathname === nextUrl.pathname ? false : defaultShouldRevalidate;
}

const ALL = "all";

/**
 * The category picked in the URL (/products?category=alerting), so a filtered
 * list can be linked to and is still there after going back from a product.
 * The page is pre-rendered without a filter, so the first render has to match
 * that; the filter applies right after.
 */
function useCategoryFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const picked = hydrated
    ? getCategory(searchParams.get("category") ?? undefined)
    : undefined;

  function pick(value: string) {
    // replace: Back leaves the page instead of stepping through past choices.
    setSearchParams(value === ALL ? {} : { category: value }, {
      replace: true,
      preventScrollReset: true,
    });
  }

  return [picked, pick] as const;
}

export default function Products({ loaderData }: Route.ComponentProps) {
  const [picked, pick] = useCategoryFilter();
  const groups = picked
    ? loaderData.groups.filter(({ category }) => category.slug === picked.slug)
    : loaderData.groups;
  const count = groups.reduce((total, { products }) => total + products.length, 0);
  const products = count === 1 ? "1 product" : `${count} products`;

  let status = `Showing all ${products}`;
  if (picked) {
    if (count > 0) status = `Showing ${products} in ${picked.label}`;
    else if (picked.slug === "auracast-hearing-loops")
      status = `Showing information about ${picked.label}`;
    else status = `No products in ${picked.label} yet`;
  }

  return (
    <>
      <div className={`${site.band} ${site.hero}`}>
        <div className={site.bandInner}>
          <h1>Products</h1>
          <Placeholder>
            intro to the shop: mail order, shipping area, how ordering works.
          </Placeholder>
          <CategoryFilter
            options={[
              { value: ALL, label: "All" },
              ...CATEGORIES.map((c) => ({ value: c.slug, label: c.label })),
            ]}
            value={picked?.slug ?? ALL}
            onChange={pick}
            status={status}
          />
        </div>
      </div>

      {groups.map(({ category, products }) => (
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
