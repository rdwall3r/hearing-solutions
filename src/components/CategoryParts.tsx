import { ProductCard } from "~/design-system";
import { Placeholder } from "~/components/Placeholder";
import type { Category } from "~/lib/categories";
import { QUESTION_PATH } from "~/lib/order";

/* Shared by the Products page and each category's own page, so a category
   looks the same in both. */

// TODO(photo): replace with real photos.
export const PLACEHOLDER_PHOTO = "/images/products/placeholder.svg";

/** The one empty state: a card for any category with no products yet. */
export function EmptyCategoryCard({
  category,
  headingLevel,
}: {
  category: Category;
  headingLevel: 2 | 3;
}) {
  return (
    <ProductCard
      title={`Ask about ${midSentence(category.label)}`}
      to={QUESTION_PATH}
      imageSrc={PLACEHOLDER_PHOTO}
      summary="No products listed yet. Tell us what you’re looking for."
      headingLevel={headingLevel}
    />
  );
}

/** "Accessories" becomes "accessories", but "OTC hearing aids" keeps its capitals. */
function midSentence(label: string) {
  return /^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
}

/** Descriptions still to be written show in the usual dashed box. */
export function CategoryDescription({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const todo = "TODO(copy): ";
  return text.startsWith(todo) ? (
    <Placeholder>{text.slice(todo.length)}</Placeholder>
  ) : (
    <p className={className}>{text}</p>
  );
}
