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
