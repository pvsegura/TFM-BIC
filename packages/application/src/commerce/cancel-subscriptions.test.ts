import { describe, expect, it } from "vitest";

import {
  CancelSubscriptionsUseCase,
  SubscriptionCancellationError,
} from "./cancel-subscriptions.use-case.js";
import { FakeCommerce, FakePaymentLedger, FakePaymentProvider } from "./test-support/fakes.js";

const NOW = new Date("2026-12-26T10:00:00.000Z");

function setup() {
  const commerce = new FakeCommerce();
  const ledger = new FakePaymentLedger(commerce);
  const stripe = new FakePaymentProvider("stripe");
  const paypal = new FakePaymentProvider("paypal");
  const subscribe = (
    provider: string,
    providerRef: string,
    status: "active" | "past_due" | "cancelled" | "expired" = "active",
    userId = "user-1",
  ) =>
    ledger.upsertSubscription(
      {
        userId,
        productId: "premium-monthly",
        status,
        currentPeriodEnd: NOW,
        cancelAtPeriodEnd: false,
        provider,
        providerRef,
        updatedAt: NOW,
      },
      NOW,
    );
  const cancelWith = (providers: FakePaymentProvider[]) =>
    new CancelSubscriptionsUseCase(commerce.subscriptions, providers).execute("user-1");
  return { stripe, paypal, subscribe, cancelWith };
}

describe("CancelSubscriptionsUseCase", () => {
  it("cancels each live subscription with the provider that charges it", async () => {
    const { stripe, paypal, subscribe, cancelWith } = setup();
    await subscribe("stripe", "sub_1");
    await subscribe("paypal", "I-1", "past_due");

    await cancelWith([stripe, paypal]);

    expect(stripe.cancelledSubscriptions).toEqual(["sub_1"]);
    expect(paypal.cancelledSubscriptions).toEqual(["I-1"]);
  });

  it("leaves ended subscriptions and other learners' alone", async () => {
    const { stripe, subscribe, cancelWith } = setup();
    await subscribe("stripe", "sub_old", "cancelled");
    await subscribe("stripe", "sub_older", "expired");
    await subscribe("stripe", "sub_other", "active", "user-2");

    await cancelWith([stripe]);

    expect(stripe.cancelledSubscriptions).toEqual([]);
  });

  it("fails when the provider cannot cancel, keeping the cause", async () => {
    const { stripe, subscribe, cancelWith } = setup();
    await subscribe("stripe", "sub_1");
    const cause = new Error("Stripe is down");
    stripe.cancelError = cause;

    const failure = await cancelWith([stripe]).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(SubscriptionCancellationError);
    expect((failure as Error).cause).toBe(cause);
  });

  it("fails when the provider that charges it is no longer configured", async () => {
    const { stripe, subscribe, cancelWith } = setup();
    await subscribe("paypal", "I-1");

    await expect(cancelWith([stripe])).rejects.toBeInstanceOf(SubscriptionCancellationError);
  });
});
