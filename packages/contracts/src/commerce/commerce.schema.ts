import {
  BOOK_COUNTRIES,
  BOOK_LEVELS,
  BOOK_ORDER_STATUSES,
  BOOK_PARTS,
  isPostcodeOf,
  LICENCE_KINDS,
  LICENCE_SOURCES,
  PAYMENT_METHODS,
  PRODUCT_BILLING,
  PRODUCT_DELIVERIES,
  PRODUCT_STATUSES,
  PURCHASE_STATUSES,
  ROLES,
  SUBSCRIPTION_STATUSES,
} from "@verbysia/domain";
import { z } from "zod";

import { boundedIntText } from "../common/whole-number-text.js";
import { courseIdSchema } from "../content/course-file.schema.js";

const isoTimestamp = z.iso.datetime();
const minor = z.number().int().min(0);

export const publicProductSchema = z.object({
  id: z.string(),
  /** The course it sells: its licences open only that course. */
  courseId: courseIdSchema,
  licenceKind: z.enum(LICENCE_KINDS),
  billing: z.enum(PRODUCT_BILLING),
  /** Online access, the level's printed books, or both. */
  delivery: z.enum(PRODUCT_DELIVERIES),
  status: z.enum(["active", "coming_soon"]),
  name: z.string(),
  description: z.string(),
  priceMinor: minor,
  currency: z.string(),
  accessDays: z.number().int().positive().nullable(),
  purchasable: z.boolean(),
  /** The ways this product can be paid for right now. */
  paymentMethods: z.array(z.enum(PAYMENT_METHODS)),
});
export const publicProductsResponseSchema = z.object({ products: z.array(publicProductSchema) });

export const myAccessResponseSchema = z.object({
  premium: z.boolean(),
  licences: z.array(
    z.object({
      id: z.uuid(),
      courseId: courseIdSchema,
      kind: z.enum(LICENCE_KINDS),
      startsAt: isoTimestamp,
      endsAt: isoTimestamp.nullable(),
      active: z.boolean(),
    }),
  ),
});

// Admin ------------------------------------------------------------------------------------------

export const adminUserSchema = z.object({
  id: z.uuid(),
  email: z.string(),
  role: z.enum(ROLES),
  emailVerified: z.boolean(),
  createdAt: isoTimestamp,
});

export const adminProductSchema = z.object({
  id: z.string(),
  courseId: courseIdSchema,
  licenceKind: z.enum(LICENCE_KINDS),
  billing: z.enum(PRODUCT_BILLING),
  delivery: z.enum(PRODUCT_DELIVERIES),
  status: z.enum(PRODUCT_STATUSES),
  namePl: z.string(),
  descriptionPl: z.string(),
  priceMinor: minor,
  currency: z.string(),
  accessDays: z.number().int().positive().nullable(),
  providerPriceId: z.string().nullable(),
  paypalPlanId: z.string().nullable(),
  sortOrder: z.number().int(),
  updatedAt: isoTimestamp,
});

export const adminLicenceSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  courseId: courseIdSchema,
  kind: z.enum(LICENCE_KINDS),
  startsAt: isoTimestamp,
  endsAt: isoTimestamp.nullable(),
  revokedAt: isoTimestamp.nullable(),
  source: z.enum(LICENCE_SOURCES),
  note: z.string().nullable(),
  active: z.boolean(),
  createdAt: isoTimestamp,
});

export const adminPurchaseSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  productId: z.string(),
  status: z.enum(PURCHASE_STATUSES),
  amountMinor: minor,
  currency: z.string(),
  provider: z.string(),
  createdAt: isoTimestamp,
  paidAt: isoTimestamp.nullable(),
  refundedAt: isoTimestamp.nullable(),
});

export const adminSubscriptionSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  productId: z.string(),
  status: z.enum(SUBSCRIPTION_STATUSES),
  currentPeriodEnd: isoTimestamp,
  cancelAtPeriodEnd: z.boolean(),
  provider: z.string(),
  updatedAt: isoTimestamp,
});

export const adminAuditEntrySchema = z.object({
  id: z.uuid(),
  actorUserId: z.uuid(),
  action: z.string(),
  targetType: z.string(),
  targetId: z.string(),
  details: z.record(z.string(), z.unknown()),
  createdAt: isoTimestamp,
});

export const adminUsersQuerySchema = z.strictObject({
  q: z.string().max(100).optional(),
  limit: boundedIntText(1, 100).optional(),
  offset: boundedIntText(0, 100_000).optional(),
});
export const adminListQuerySchema = z.strictObject({ limit: boundedIntText(1, 200).optional() });
export const adminUserIdParamSchema = z.strictObject({ userId: z.uuid() });
export const adminLicenceIdParamSchema = z.strictObject({ licenceId: z.uuid() });
export const adminProductIdParamSchema = z.strictObject({
  productId: z
    .string()
    .regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/)
    .max(64),
});

export const adminUpdateProductRequestSchema = z
  .strictObject({
    status: z.enum(PRODUCT_STATUSES).optional(),
    namePl: z.string().trim().min(1).max(120).optional(),
    descriptionPl: z.string().trim().min(1).max(500).optional(),
    priceMinor: z.number().int().min(0).max(10_000_000).optional(),
    accessDays: z.number().int().min(1).max(3660).nullable().optional(),
    providerPriceId: z.string().trim().min(1).max(200).nullable().optional(),
    paypalPlanId: z
      .string()
      .trim()
      .regex(/^P-[A-Z0-9]{1,48}$/)
      .nullable()
      .optional(),
  })
  .refine((body) => Object.keys(body).length > 0, { message: "Nothing to change." });

export const adminGrantLicenceRequestSchema = z.strictObject({
  /** The one course the licence opens. */
  courseId: courseIdSchema,
  kind: z.enum(LICENCE_KINDS),
  days: z.number().int().min(1).max(3660).nullable(),
  note: z.string().trim().max(500).nullable(),
});

export const adminUsersResponseSchema = z.object({
  users: z.array(adminUserSchema),
  total: z.number().int().min(0),
});
export const adminUserDetailResponseSchema = z.object({
  user: adminUserSchema,
  licences: z.array(adminLicenceSchema),
  purchases: z.array(adminPurchaseSchema),
  subscriptions: z.array(adminSubscriptionSchema),
});

export type PublicProduct = z.infer<typeof publicProductSchema>;
export type PaymentMethod = PublicProduct["paymentMethods"][number];
export type MyAccessResponse = z.infer<typeof myAccessResponseSchema>;
export type AdminUser = z.infer<typeof adminUserSchema>;
export type AdminProduct = z.infer<typeof adminProductSchema>;
export type AdminLicence = z.infer<typeof adminLicenceSchema>;
export type AdminPurchase = z.infer<typeof adminPurchaseSchema>;
export type AdminSubscription = z.infer<typeof adminSubscriptionSchema>;
export type AdminAuditEntryResponse = z.infer<typeof adminAuditEntrySchema>;
export type AdminUserDetailResponse = z.infer<typeof adminUserDetailResponseSchema>;
export type AdminUpdateProductRequest = z.infer<typeof adminUpdateProductRequestSchema>;
export type AdminGrantLicenceRequest = z.infer<typeof adminGrantLicenceRequestSchema>;

/** The terms of sale the checkout consent refers to; bump with every published wording. */
export const CURRENT_TERMS_VERSION = "regulamin-v4";

/**
 * POST /checkout — the product to buy; the user is always the session's. Both consents must be
 * given explicitly before the payment page opens: the terms of sale, and the request to start
 * delivering the digital content at once with the acknowledgement that the 14-day right of
 * withdrawal is then lost (Polish consumer law, digital content). Draft pending legal review.
 */
export const checkoutRequestSchema = z.strictObject({
  productId: z
    .string()
    .regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/)
    .max(64),
  acceptTerms: z.literal(true),
  startDeliveryNow: z.literal(true),
  /** How to pay; without it the server uses the first way the product offers. */
  method: z.enum(PAYMENT_METHODS).optional(),
});
// Printed books ------------------------------------------------------------------------------------

/** One line of a postal address, as the printer accepts it (Lulu's limits). */
const addressLine = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    // eslint-disable-next-line no-control-regex -- control characters are exactly what is refused
    .regex(/^[^\u0000-\u001f\u007f<>]+$/);
export const ADDRESS_LIMITS = { name: 35, street: 30, city: 30, phone: 20 } as const;
export const shippingAddressSchema = z
  .strictObject({
    name: addressLine(ADDRESS_LIMITS.name),
    street1: addressLine(ADDRESS_LIMITS.street),
    street2: addressLine(ADDRESS_LIMITS.street).nullable(),
    city: addressLine(ADDRESS_LIMITS.city),
    postcode: z.string().trim().max(10),
    country: z.enum(BOOK_COUNTRIES),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s\-./()]{8,20}$/)
      .max(ADDRESS_LIMITS.phone),
  })
  .refine((address) => isPostcodeOf(address.country, address.postcode), {
    path: ["postcode"],
    error: "Postcode does not match the country.",
  });

/**
 * POST /book-orders — printed books, or the pack with the online course. `startDeliveryNow` is the
 * digital-content consent and is required only for the pack (the server checks it).
 */
export const bookOrderRequestSchema = z.strictObject({
  productId: checkoutRequestSchema.shape.productId,
  acceptTerms: z.literal(true),
  startDeliveryNow: z.boolean(),
  method: z.enum(PAYMENT_METHODS).optional(),
  address: shippingAddressSchema,
});

const bookOrderFields = {
  id: z.uuid(),
  status: z.enum(BOOK_ORDER_STATUSES),
  trackingId: z.string().nullable(),
  trackingUrl: z.url().nullable(),
  createdAt: isoTimestamp,
  updatedAt: isoTimestamp,
};
const bookLevelSchema = z.object({ courseId: courseIdSchema, levelId: z.enum(BOOK_LEVELS) });
/** GET /me/books — the learner's printed orders, and the levels whose books they may download. */
export const myBooksResponseSchema = z.object({
  orders: z.array(z.object({ ...bookOrderFields, productName: z.string() })),
  downloads: z.array(bookLevelSchema),
});
/** POST /me/books/download */
export const bookDownloadRequestSchema = z.strictObject({
  ...bookLevelSchema.shape,
  part: z.enum(BOOK_PARTS),
});

export const adminBookOrderSchema = z.object({
  ...bookOrderFields,
  userId: z.uuid(),
  productId: z.string(),
  address: z.object({
    name: z.string(),
    street1: z.string(),
    street2: z.string().nullable(),
    city: z.string(),
    postcode: z.string(),
    country: z.string(),
    phone: z.string(),
  }),
  printJobId: z.string().nullable(),
  problem: z.string().nullable(),
});
export const adminBookOrdersResponseSchema = z.object({
  /** Whether the printer and the storage of the PDFs are configured. */
  printingEnabled: z.boolean(),
  orders: z.array(adminBookOrderSchema),
});
export const bookOrderIdParamSchema = z.strictObject({ orderId: z.uuid() });

export type ShippingAddressInput = z.infer<typeof shippingAddressSchema>;
export type BookOrderRequest = z.infer<typeof bookOrderRequestSchema>;
export type MyBooksResponse = z.infer<typeof myBooksResponseSchema>;
export type BookDownloadRequest = z.infer<typeof bookDownloadRequestSchema>;
export type AdminBookOrder = z.infer<typeof adminBookOrderSchema>;

/** POST /checkout/paypal/confirm — the order PayPal names in the return URL (`token`). */
export const confirmPayPalRequestSchema = z.strictObject({
  orderId: z.string().regex(/^[A-Z0-9]{1,36}$/),
});
export const confirmPayPalResponseSchema = z.object({ status: z.enum(["captured", "declined"]) });
/** POST /billing/portal — which provider's page; the body may be left out. */
export const billingPortalRequestSchema = z.strictObject({
  method: z.enum(PAYMENT_METHODS).optional(),
});
/** POST /checkout and POST /billing/portal answer with where to send the browser. */
export const redirectResponseSchema = z.object({ url: z.url() });
export const syncProvidersResponseSchema = z.object({ synced: z.array(z.string()) });
