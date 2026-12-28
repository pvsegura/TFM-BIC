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
  const paypal = new FakePaymentProvider();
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
  return { paypal, subscribe, cancelWith };
}

describe("CancelSubscriptionsUseCase", () => {
  it("cancels each live subscription with the provider that charges it", async () => {
    const { paypal, subscribe, cancelWith } = setup();
    await subscribe("paypal", "I-1");
    await subscribe("paypal", "I-2", "past_due");

    await cancelWith([paypal]);

    expect(paypal.cancelledSubscriptions).toEqual(["I-1", "I-2"]);
  });

  it("is not blocked by a Stripe subscription: Stripe only ever ran in test mode here", async () => {
    const { paypal, subscribe, cancelWith } = setup();
    await subscribe("stripe", "sub_1");
    await subscribe("paypal", "I-1");

    await cancelWith([paypal]);

    expect(paypal.cancelledSubscriptions).toEqual(["I-1"]);
  });

  it("leaves ended subscriptions and other learners' alone", async () => {
    const { paypal, subscribe, cancelWith } = setup();
    await subscribe("paypal", "sub_old", "cancelled");
    await subscribe("paypal", "sub_older", "expired");
    await subscribe("paypal", "sub_other", "active", "user-2");

    await cancelWith([paypal]);

    expect(paypal.cancelledSubscriptions).toEqual([]);
  });

  it("fails when the provider cannot cancel, keeping the cause", async () => {
    const { paypal, subscribe, cancelWith } = setup();
    await subscribe("paypal", "sub_1");
    const cause = new Error("PayPal is down");
    paypal.cancelError = cause;

    const failure = await cancelWith([paypal]).catch((error: unknown) => error);

    expect(failure).toBeInstanceOf(SubscriptionCancellationError);
    expect((failure as Error).cause).toBe(cause);
  });

  it("fails when the provider that charges it is no longer configured", async () => {
    const { subscribe, cancelWith } = setup();
    await subscribe("paypal", "I-1");

    await expect(cancelWith([])).rejects.toBeInstanceOf(SubscriptionCancellationError);
  });
});
