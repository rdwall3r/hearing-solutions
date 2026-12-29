import { useEffect, useState, useSyncExternalStore } from "react";
import {
  useLocation,
  useNavigationType,
  useSearchParams,
  type ShouldRevalidateFunctionArgs,
} from "react-router";
import type { Route } from "./+types/products";
import { Link, ProductCard } from "~/design-system";
import { CategoryFilter } from "~/components/CategoryFilter";
import {
  CategoryDescription,
  EmptyCategoryCard,
  PLACEHOLDER_PHOTO,
} from "~/components/CategoryParts";
import { Placeholder } from "~/components/Placeholder";
import { CATEGORIES, type Category } from "~/lib/categories";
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

/** Auracast and hearing loops has these cards, which lead to its own page. */
const LOOPS_PAGE = "/products/auracast-hearing-loops";
const LOOPS_CARDS = [
  {
    title: "Auracast",
    to: `${LOOPS_PAGE}#auracast`,
    imageSrc: PLACEHOLDER_PHOTO,
    summary: "A Bluetooth feature that broadcasts sound to every compatible device in range.",
  },
  {
    title: "Hearing loops",
    to: `${LOOPS_PAGE}#hearing-loops`,
    imageSrc: PLACEHOLDER_PHOTO,
    summary:
      "A wire around a room or at a counter that sends sound to hearing aids with a telecoil.",
  },
];

/**
 * The picked categories. None picked means all of them. They're copied to the URL
 * (/products?category=alerting&category=accessories), so a filtered list can be
 * linked to and is still there after going back from a product.
 */
function useCategoryFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigationType = useNavigationType();
  const { key } = useLocation();
  // The page is pre-rendered without a filter, so the first render has to match
  // that. The effect below applies the URL's filter right after.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  // Kept here as well as in the URL, which updates a moment later: otherwise
  // the second of two quick presses would undo the first.
  const [slugs, setSlugs] = useState(() =>
    hydrated ? searchParams.getAll("category") : [],
  );

  // Follow the URL when a link or the Back button changes it. Our own changes
  // below are the only ones that use "replace".
  useEffect(() => {
    if (navigationType !== "REPLACE") setSlugs(searchParams.getAll("category"));
  }, [key]);

  function pick(next: string[]) {
    setSlugs(next);
    // replace: Back leaves the page instead of stepping through past choices.
    setSearchParams({ category: next }, { replace: true, preventScrollReset: true });
  }

  return [CATEGORIES.filter((c) => slugs.includes(c.slug)), pick] as const;
}

/** The line under the pills that says what's showing. */
function describeResults(picked: Category[], count: number) {
  const products = count === 1 ? "1 product" : `${count} products`;
  if (picked.length === 0) return `Showing all ${products}`;
  if (picked.length > 1)
    return `Showing ${picked.length} categories with ${count > 0 ? products : "no products yet"}`;

  const [{ slug, label }] = picked;
  if (count > 0) return `Showing ${products} in ${label}`;
  if (slug === "auracast-hearing-loops") return `Showing information about ${label}`;
  return `No products in ${label} yet`;
}

export default function Products({ loaderData }: Route.ComponentProps) {
  const [picked, pick] = useCategoryFilter();
  const groups = loaderData.groups.filter(
    ({ category }) => picked.length === 0 || picked.some((c) => c.slug === category.slug),
  );
  const count = groups.reduce((total, { products }) => total + products.length, 0);

  return (
    <>
      <div className={`${site.band} ${site.hero}`}>
        <div className={site.bandInner}>
          <h1>Products</h1>
          <Placeholder>
            intro to the shop: mail order, shipping area, how ordering works.
          </Placeholder>
          <CategoryFilter
            options={CATEGORIES.map((c) => ({ value: c.slug, label: c.label }))}
            values={picked.map((c) => c.slug)}
            onChange={pick}
            status={describeResults(picked, count)}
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
          <div>
            <CategoryDescription text={category.description} />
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
              {products.length === 0 &&
                (category.slug === "auracast-hearing-loops" ? (
                  LOOPS_CARDS.map((card) => (
                    <li key={card.title}>
                      <ProductCard {...card} headingLevel={3} />
                    </li>
                  ))
                ) : (
                  <li>
                    <EmptyCategoryCard category={category} headingLevel={3} />
                  </li>
                ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
