import { fakeProduct } from "@verbysia/application/testing";
import Stripe from "stripe";
import { describe, expect, it } from "vitest";

import { StripePaymentProvider } from "./stripe-payment-provider.js";

/** Stripe's API answering every request with one status and body. */
function stripe(status: number, body: unknown) {
  const calls: string[] = [];
  const request: typeof fetch = (input, init) => {
    calls.push(`${init?.method ?? "GET"} ${new URL(input).pathname}`);
    return Promise.resolve(new Response(JSON.stringify(body), { status }));
  };
  const provider = new StripePaymentProvider(
    "sk_test_fake",
    "whsec_fake",
    Stripe.createFetchHttpClient(request),
  );
  return { provider, calls };
}

describe("Stripe book orders", () => {
  const session = async (delivery: "books" | "pack") => {
    let body = new URLSearchParams();
    const request: typeof fetch = (_input, init) => {
      if (typeof init?.body === "string") body = new URLSearchParams(init.body);
      return Promise.resolve(
        new Response(JSON.stringify({ id: "cs_1", url: "https://pay.example", customer: "cus_1" })),
      );
    };
    const provider = new StripePaymentProvider(
      "sk_test_fake",
      "whsec_fake",
      Stripe.createFetchHttpClient(request),
    );
    await provider.createCheckout({
      product: fakeProduct({ delivery, providerPriceId: "price_1" }),
      userId: "user-1",
      email: "anna@example.pl",
      customerRef: "cus_1",
      termsVersion: "regulamin-v4",
      bookOrderId: "order-1",
      successUrl: "https://app.example/zakup/ksiazka",
      cancelUrl: "https://app.example/zakup/ksiazka/anulowano",
    });
    return body;
  };

  it("names the order in the checkout and records only the consents that were given", async () => {
    const books = await session("books");
    expect(books.get("metadata[bookOrderId]")).toBe("order-1");
    expect(books.has("metadata[immediateDeliveryConsent]")).toBe(false);
    expect((await session("pack")).get("metadata[immediateDeliveryConsent]")).toBe("accepted");
  });

  it("reads the order back from the payment", async () => {
    const payload = JSON.stringify({
      id: "evt_1",
      object: "event",
      type: "checkout.session.completed",
      data: {
        object: {
          id: "cs_1",
          object: "checkout.session",
          mode: "payment",
          payment_status: "paid",
          customer: "cus_1",
          payment_intent: "pi_1",
          client_reference_id: "user-1",
          amount_total: 16900,
          currency: "pln",
          metadata: { userId: "user-1", productId: "books-a1", bookOrderId: "order-1" },
        },
      },
    });
    const signature = await Stripe.webhooks.generateTestHeaderStringAsync({
      payload,
      secret: "whsec_fake",
    });
    const event = await stripe(200, {}).provider.parseWebhook(new TextEncoder().encode(payload), {
      "stripe-signature": signature,
    });
    expect(event).toMatchObject({ kind: "checkout_completed", bookOrderId: "order-1" });
  });
});

describe("Stripe subscription cancellation", () => {
  it("cancels the subscription at once", async () => {
    const { provider, calls } = stripe(200, { id: "sub_1", status: "canceled" });
    await provider.cancelSubscription("sub_1");
    expect(calls).toEqual(["DELETE /v1/subscriptions/sub_1"]);
  });

  it("accepts a subscription that no longer exists", async () => {
    const { provider } = stripe(404, {
      error: { type: "invalid_request_error", code: "resource_missing", message: "No such" },
    });
    await expect(provider.cancelSubscription("sub_1")).resolves.toBeUndefined();
  });

  it("fails when Stripe refuses", async () => {
    const { provider } = stripe(401, {
      error: { type: "invalid_request_error", message: "Invalid API key" },
    });
    await expect(provider.cancelSubscription("sub_1")).rejects.toThrow("Invalid API key");
  });
});
