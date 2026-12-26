import {
  confirmPayPalResponseSchema,
  myAccessResponseSchema,
  publicProductsResponseSchema,
  redirectResponseSchema,
  syncProvidersResponseSchema,
  type MyAccessResponse,
  type PaymentMethod,
  type PublicProduct,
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

/** Admin: creates the Stripe prices and PayPal plans active products still lack. */
export async function syncProductsWithProvider(): Promise<string[]> {
  return syncProvidersResponseSchema.parse(
    await requestJson("/admin/products/sync-provider", postJson()),
  ).synced;
}
