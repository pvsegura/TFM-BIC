import type { ProductDelivery } from "./book-order.js";
import type { Licence, LicenceKind } from "./entitlement.js";

/** `one_off`: a single payment for a licence; `subscription`: recurring monthly or yearly. */
export const PRODUCT_BILLING = ["one_off", "monthly", "yearly"] as const;
export type ProductBilling = (typeof PRODUCT_BILLING)[number];

/** `draft` products are never offered for sale (levels not published yet). */
export const PRODUCT_STATUSES = ["draft", "active", "archived"] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

/** Who can take the payment. Each one works on its own; both may be offered at once. */
export const PAYMENT_METHODS = ["stripe", "paypal"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const PURCHASE_STATUSES = ["pending", "paid", "failed", "refunded", "cancelled"] as const;
export type PurchaseStatus = (typeof PURCHASE_STATUSES)[number];

export const SUBSCRIPTION_STATUSES = ["active", "past_due", "cancelled", "expired"] as const;
export type SubscriptionStatus = (typeof SUBSCRIPTION_STATUSES)[number];

/** Where a licence came from — `admin` grants are manual (support, gifts, testing). */
export const LICENCE_SOURCES = ["purchase", "subscription", "admin"] as const;
export type LicenceSource = (typeof LICENCE_SOURCES)[number];

export interface Product {
  id: string;
  /** The course the product sells (courses.json id); its licences open only that course. */
  courseId: string;
  licenceKind: LicenceKind;
  billing: ProductBilling;
  /** For books and packs, `licenceKind` says which level's books they are. */
  delivery: ProductDelivery;
  status: ProductStatus;
  namePl: string;
  descriptionPl: string;
  /** In the currency's minor unit (grosze for PLN). */
  priceMinor: number;
  currency: string;
  /** One-off licence length; null = indefinite. */
  accessDays: number | null;
  /** Stripe's price id. */
  providerPriceId: string | null;
  /** PayPal's billing plan id; only subscriptions need one (a one-off PayPal order carries its price). */
  paypalPlanId: string | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Purchase {
  id: string;
  userId: string;
  productId: string;
  status: PurchaseStatus;
  amountMinor: number;
  currency: string;
  provider: string;
  providerRef: string | null;
  createdAt: Date;
  paidAt: Date | null;
  refundedAt: Date | null;
}

export interface Subscription {
  id: string;
  userId: string;
  productId: string;
  status: SubscriptionStatus;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  provider: string;
  providerRef: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LicenceRecord extends Licence {
  id: string;
  userId: string;
  source: LicenceSource;
  sourceId: string | null;
  note: string | null;
  createdAt: Date;
}

export interface AdminAuditEntry {
  id: string;
  actorUserId: string;
  action: string;
  targetType: string;
  targetId: string;
  details: Record<string, unknown>;
  createdAt: Date;
}

/** Whether this way of paying still needs something created at the provider before the product can be sold. */
export function needsProviderSetup(
  product: Pick<Product, "billing" | "providerPriceId" | "paypalPlanId">,
  method: PaymentMethod,
): boolean {
  return method === "stripe"
    ? product.providerPriceId === null
    : product.billing !== "one_off" && product.paypalPlanId === null;
}

/** The configured ways a product may be paid for right now; none = it cannot be bought. */
export function paymentMethodsFor(
  product: Pick<Product, "status" | "billing" | "providerPriceId" | "paypalPlanId">,
  configured: readonly PaymentMethod[],
): PaymentMethod[] {
  if (product.status !== "active") return [];
  return configured.filter((method) => !needsProviderSetup(product, method));
}
