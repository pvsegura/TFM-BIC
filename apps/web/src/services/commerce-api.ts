import {
  confirmPayPalResponseSchema,
  myAccessResponseSchema,
  myBooksResponseSchema,
  publicProductsResponseSchema,
  redirectResponseSchema,
  syncProvidersResponseSchema,
  withdrawalResponseSchema,
  type BookDownloadRequest,
  type BookOrderRequest,
  type MyAccessResponse,
  type MyBooksResponse,
  type PaymentMethod,
  type PublicProduct,
  type WithdrawalRequest,
  type WithdrawalResponse,
} from "@verbysia/contracts";

import { requestJson, requestPublicJson } from "./api-request.js";

/** The public price list (no session). */
export async function fetchProducts(): Promise<PublicProduct[]> {
  return publicProductsResponseSchema.parse(await requestPublicJson("/products")).products;
}

/** The signed-in learner's own licences. */
export async function fetchMyAccess(): Promise<MyAccessResponse> {
  return myAccessResponseSchema.parse(await requestJson("/me/access"));
}

const postJson = (body?: unknown): RequestInit => ({
  method: "POST",
  headers: body === undefined ? {} : { "Content-Type": "application/json" },
  ...(body === undefined ? {} : { body: JSON.stringify(body) }),
});

/** Starts a hosted checkout for the session's user; returns where to send the browser. */
export async function startCheckout(productId: string, method: PaymentMethod): Promise<string> {
  // Only called after the learner ticked both consent boxes in the buy dialog.
  const body = { productId, acceptTerms: true, startDeliveryNow: true, method };
  return redirectResponseSchema.parse(await requestJson("/checkout", postJson(body))).url;
}

/** Saves a book order with its delivery address; returns the payment page's address. */
export async function startBookOrder(order: BookOrderRequest): Promise<string> {
  return redirectResponseSchema.parse(await requestJson("/book-orders", postJson(order))).url;
}

/** The learner's printed orders and the levels whose books they may download. */
export async function fetchMyBooks(): Promise<MyBooksResponse> {
  return myBooksResponseSchema.parse(await requestJson("/me/books"));
}

/** A short-lived address of one book's PDF. */
export async function fetchBookUrl(book: BookDownloadRequest): Promise<string> {
  return redirectResponseSchema.parse(await requestJson("/me/books/download", postJson(book))).url;
}

/** Collects the PayPal order the learner has just approved; access still comes from the webhook. */
export async function confirmPayPalOrder(orderId: string): Promise<"captured" | "declined"> {
  return confirmPayPalResponseSchema.parse(
    await requestJson("/checkout/paypal/confirm", postJson({ orderId })),
  ).status;
}

/** The provider's self-service page for the session's user. */
export async function openBillingPortal(method?: PaymentMethod): Promise<string> {
  return redirectResponseSchema.parse(
    await requestJson("/billing/portal", postJson(method ? { method } : undefined)),
  ).url;
}

/** Sends a consumer's statement that they withdraw from a contract; needs no session. */
export async function sendWithdrawal(statement: WithdrawalRequest): Promise<WithdrawalResponse> {
  return withdrawalResponseSchema.parse(await requestJson("/withdrawals", postJson(statement)));
}

/** Admin: creates the PayPal plans active subscriptions still lack. */
export async function syncProductsWithProvider(): Promise<string[]> {
  return syncProvidersResponseSchema.parse(
    await requestJson("/admin/products/sync-provider", postJson()),
  ).synced;
}
