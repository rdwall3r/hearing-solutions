import { getOrderProducts } from "~/lib/products.server";

/**
 * /order-products.json: written at build time. The Pages Function reads it to
 * check orders, since it can't trust prices sent by the browser.
 */
export function loader() {
  return Response.json(getOrderProducts());
}
