import { data } from "react-router";
import type { Route } from "./+types/product";
import { formatPrice, Link, Notice, Subheading } from "~/design-system";
import { Placeholder } from "~/components/Placeholder";
import { getCategory } from "~/lib/categories";
import { getProduct, productPath } from "~/lib/products.server";
import { pageTitle, SITE } from "~/lib/site";
import site from "~/styles/site.module.css";

export function loader({ params }: Route.LoaderArgs) {
  const product = getProduct(params.category, params.slug);
  const category = getCategory(params.category);
  if (!product || !category) throw data("Product not found", { status: 404 });
  return { product, category, path: productPath(product) };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: pageTitle("Product not found") }];
  const { product, path } = loaderData;
  const url = new URL(path, SITE.url).href;

  return [
    { title: pageTitle(product.title) },
    // TODO(copy): uses the card summary for now. Add a `metaDescription` field if needed.
    { name: "description", content: product.summary },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.title,
        sku: product.slug,
        brand: { "@type": "Brand", name: product.brand },
        description: product.summary,
        image: product.images.map((img) => new URL(img.src, SITE.url).href),
        url,
        offers: {
          "@type": "Offer",
          url,
          price: product.price.toFixed(2),
          priceCurrency: "USD",
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          seller: { "@type": "Person", name: SITE.owner },
        },
      },
    },
  ];
}

export default function Product({ loaderData }: Route.ComponentProps) {
  const { product, category } = loaderData;
  const [mainImage, ...moreImages] = product.images;

  return (
    <>
      <nav aria-label="Breadcrumb" className={site.breadcrumbs}>
        <ol role="list" className="list-reset">
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>
            <Link to={`/products/${category.slug}`}>{category.label}</Link>
          </li>
          <li>
            <Link to={`/products/${category.slug}/${product.slug}`} aria-current="page">
              {product.title}
            </Link>
          </li>
        </ol>
      </nav>

      <div className={site.productLayout}>
        <div>
          {mainImage && (
            <img
              className={site.productImage}
              src={mainImage.src}
              alt={mainImage.alt}
              width={480}
              height={360}
            />
          )}
          {moreImages.length > 0 && (
            <ul role="list" className={`list-reset ${site.grid}`}>
              {moreImages.map((img) => (
                <li key={img.src}>
                  <img className={site.productImage} src={img.src} alt={img.alt} loading="lazy" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h1 className={site.productTitle}>{product.title}</h1>
          <dl className={site.facts}>
            <div>
              <dt className="visually-hidden">Price</dt>
              <dd className={site.price}>{formatPrice(product.price)}</dd>
            </div>
            <div>
              <dt className="visually-hidden">Availability</dt>
              <dd>{product.inStock ? "In stock" : "Out of stock"}</dd>
            </div>
            <div>
              <dt>Brand:</dt>
              <dd>{product.brand}</dd>
            </div>
          </dl>
          <p>{product.summary}</p>
          <p className={site.actions}>
            <Link to={`/order?product=${product.slug}`} variant="button">
              {product.inStock ? "Order or ask about this" : "Ask about availability"}
            </Link>
          </p>

          {product.otc && (
            // Wording follows FDA OTC hearing aid rules (21 CFR 800.30).
            // TODO(copy): confirm against the manufacturer's labeling.
            <Notice tone="info" title="Over-the-counter hearing aid" headingLevel={2}>
              <p>
                This device is intended for adults age 18 and older with perceived mild to
                moderate hearing loss.
              </p>
            </Notice>
          )}

        </div>
      </div>

      <section className={site.ruledSection} aria-labelledby="details-heading">
        <h2 id="details-heading">Details</h2>
        <div>
          {product.paragraphs.length > 0 ? (
            product.paragraphs.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <Placeholder>product description.</Placeholder>
          )}
        </div>
      </section>

      {product.upgradeEligible && (
        <section
          className={`${site.band} ${site.serviceBand}`}
          aria-labelledby="local-help-heading"
        >
          <div className={`${site.bandInner} ${site.split}`}>
            <div>
              <h2 id="local-help-heading">Local help in {SITE.location}</h2>
              <Subheading>In person, by appointment.</Subheading>
              <Placeholder>
                how professional testing and programming can help with this device.
              </Placeholder>
            </div>
            <ul role="list" className={`list-reset ${site.ruledList}`}>
              <li>
                <Link to="/services#hearing-tests">Hearing tests</Link>
              </li>
              <li>
                <Link to="/services#otc-programming">OTC hearing aid programming</Link>
              </li>
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
