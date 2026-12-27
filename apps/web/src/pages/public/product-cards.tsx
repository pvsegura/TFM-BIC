import type { PublicProduct } from "@verbysia/contracts";
import { useQuery } from "@tanstack/react-query";

import { ACTIVE_COURSE } from "../../course/courses.js";
import { formatPrice, m } from "../../i18n/index.js";
import { fetchProducts } from "../../services/commerce-api.js";
import { Card } from "./public-parts.js";

function suffix(product: PublicProduct): string {
  const p = m.marketing.pricing;
  if (product.billing === "monthly") return p.perMonth;
  if (product.billing === "yearly") return p.perYear;
  return p.oneOff;
}

/** Compact price cards: the free plan plus every active product of the page's course. */
export function ProductCards() {
  const products = useQuery({ queryKey: ["products"], queryFn: fetchProducts });
  // Each course has its own plans, in its market's currency.
  const list = (products.data ?? []).filter(
    (product) =>
      product.status === "active" &&
      product.delivery === "digital" &&
      product.courseId === ACTIVE_COURSE.id,
  );
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <li>
        <Card className="h-full">
          <h3 className="font-display text-lg font-bold">{m.marketing.pricing.freeName}</h3>
          <p className="mt-1 font-display text-2xl font-bold">{m.marketing.pricing.freePrice}</p>
          <p className="mt-1 text-sm">{m.marketing.pricing.freeFeatures.join(" · ")}</p>
        </Card>
      </li>
      {list.map((product) => (
        <li key={product.id}>
          <Card className={`h-full ${product.billing === "yearly" ? "ring-2 ring-accent" : ""}`}>
            <h3 className="font-display text-lg font-bold">{product.name}</h3>
            <p className="mt-1">
              <span className="font-display text-2xl font-bold">
                {formatPrice(product.priceMinor, product.currency)}
              </span>{" "}
              <span className="text-sm text-primary/70 dark:text-surface/70">
                {suffix(product)}
              </span>
            </p>
            <p className="mt-1 text-sm text-primary/80 dark:text-surface/80">
              {product.description}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
