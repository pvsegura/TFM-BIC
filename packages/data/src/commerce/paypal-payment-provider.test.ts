import { InvalidWebhookError, type CheckoutRequest } from "@verbysia/application";
import { fakeProduct } from "@verbysia/application/testing";
import { describe, expect, it } from "vitest";

import { PayPalPaymentProvider } from "./paypal-payment-provider.js";

const USER = "11111111-1111-4111-8111-111111111111";
const CUSTOM = `verbysia,${USER},course-a1,regulamin-v3`;
const HEADERS = {
  "paypal-auth-algo": "SHA256withRSA",
  "paypal-cert-url": "https://api.paypal.com/cert",
  "paypal-transmission-id": "t-1",
  "paypal-transmission-sig": "sig",
  "paypal-transmission-time": "2026-12-26T10:00:00Z",
};

interface Refusal {
  status: number;
  body: unknown;
}

function isRefusal(answer: unknown): answer is Refusal {
  return typeof (answer as Partial<Refusal>).status === "number";
}

/** PayPal's API as a table of `METHOD /path` → answer; records every request. */
function paypal(routes: Record<string, unknown>, verification = "SUCCESS") {
  const calls: { route: string; body: string }[] = [];
  const all: Record<string, unknown> = {
    "POST /v1/oauth2/token": { access_token: "tok", expires_in: 32400 },
    "POST /v1/notifications/verify-webhook-signature": { verification_status: verification },
    ...routes,
  };
  const request: typeof fetch = (input, init) => {
    const url = new URL(input);
    const route = `${init?.method ?? "GET"} ${url.pathname}`;
    calls.push({ route, body: typeof init?.body === "string" ? init.body : "" });
    const found = all[route];
    if (found === undefined) return Promise.reject(new Error(`Unexpected call: ${route}`));
    const { status, body } = isRefusal(found) ? found : { status: 200, body: found };
    return Promise.resolve(new Response(JSON.stringify(body), { status }));
  };
  const provider = new PayPalPaymentProvider(
    { environment: "sandbox", clientId: "id", clientSecret: "secret", webhookId: "WH1" },
    request,
  );
  const webhook = (event_type: string, resource: unknown) =>
    provider.parseWebhook(
      new TextEncoder().encode(JSON.stringify({ id: "WH-EVT", event_type, resource })),
      HEADERS,
    );
  const sent = (route: string): unknown =>
    JSON.parse(calls.find((c) => c.route === route)?.body ?? "null");
  return { provider, webhook, calls, sent };
}

function checkout(product: CheckoutRequest["product"]): CheckoutRequest {
  return {
    product,
    userId: USER,
    email: "anna@example.pl",
    customerRef: null,
    termsVersion: "regulamin-v3",
    bookOrderId: null,
    successUrl: "https://app.example/zakup/sukces",
    cancelUrl: "https://app.example/cennik",
  };
}

const premium = (overrides = {}) =>
  fakeProduct({
    id: "premium-monthly",
    licenceKind: "PREMIUM_MONTHLY",
    billing: "monthly",
    priceMinor: 4905,
    paypalPlanId: "P-1",
    ...overrides,
  });

describe("PayPal checkout", () => {
  it("creates an order with the server's price and sends the buyer to PayPal", async () => {
    const { provider, sent } = paypal({
      "POST /v2/checkout/orders": {
        id: "ORDER1",
        links: [{ rel: "payer-action", href: "https://www.sandbox.paypal.com/pay" }],
      },
    });
    const result = await provider.createCheckout(checkout(fakeProduct()));

    expect(result).toEqual({ url: "https://www.sandbox.paypal.com/pay", customerRef: null });
    expect(sent("POST /v2/checkout/orders")).toMatchObject({
      intent: "CAPTURE",
      purchase_units: [{ custom_id: CUSTOM, amount: { currency_code: "PLN", value: "149.00" } }],
    });
  });

  it("starts a subscription on the product's plan", async () => {
    const { provider, sent } = paypal({
      "POST /v1/billing/subscriptions": {
        id: "I-1",
        links: [{ rel: "approve", href: "https://www.sandbox.paypal.com/sub" }],
      },
    });
    expect((await provider.createCheckout(checkout(premium()))).url).toContain("/sub");
    expect(sent("POST /v1/billing/subscriptions")).toMatchObject({ plan_id: "P-1" });
  });

  it("keeps the custom id within PayPal's 127 characters for the longest product id", async () => {
    const { provider, sent } = paypal({
      "POST /v1/billing/subscriptions": { id: "I", links: [{ rel: "approve", href: "https://x" }] },
    });
    await provider.createCheckout(checkout(premium({ id: "a".repeat(64) })));
    const body = sent("POST /v1/billing/subscriptions") as { custom_id: string };
    expect(body.custom_id.length).toBeLessThanOrEqual(127);
  });

  it("creates an endless plan at the product's price", async () => {
    const { provider, sent } = paypal({
      "POST /v1/catalogs/products": { id: "PROD-1" },
      "POST /v1/billing/plans": { id: "P-NEW" },
    });
    expect(await provider.ensurePrice(premium())).toBe("P-NEW");
    expect(sent("POST /v1/billing/plans")).toMatchObject({
      product_id: "PROD-1",
      billing_cycles: [
        {
          total_cycles: 0,
          frequency: { interval_unit: "MONTH" },
          pricing_scheme: { fixed_price: { currency_code: "PLN", value: "49.05" } },
        },
      ],
    });
  });
});

describe("PayPal confirmation when the buyer comes back", () => {
  const order = { id: "ORDER1", purchase_units: [{ custom_id: CUSTOM }] };
  const captureRoute = "POST /v2/checkout/orders/ORDER1/capture";
  const captured = (status: string) => ({
    purchase_units: [{ payments: { captures: [{ status }] } }],
  });
  const refused = (issue: string) => ({ status: 422, body: { details: [{ issue }] } });

  it.each([
    ["completed", captured("COMPLETED"), "captured"],
    ["pending review", captured("PENDING"), "captured"],
    ["declined capture", captured("DECLINED"), "declined"],
    ["already collected by the webhook", refused("ORDER_ALREADY_CAPTURED"), "captured"],
    ["refused by the bank", refused("INSTRUMENT_DECLINED"), "declined"],
  ])("%s", async (_name, answer, expected) => {
    const { provider } = paypal({
      "GET /v2/checkout/orders/ORDER1": order,
      [captureRoute]: answer,
    });
    expect(await provider.confirmCheckout("ORDER1", USER)).toBe(expected);
  });

  it("never collects another learner's order", async () => {
    const { provider, calls } = paypal({ "GET /v2/checkout/orders/ORDER1": order });
    expect(await provider.confirmCheckout("ORDER1", "someone-else")).toBeNull();
    expect(calls.map((c) => c.route)).not.toContain(captureRoute);
  });

  it("treats an unknown order as not found", async () => {
    const { provider } = paypal({ "GET /v2/checkout/orders/ORDER1": { status: 404, body: {} } });
    expect(await provider.confirmCheckout("ORDER1", USER)).toBeNull();
  });
});

describe("PayPal webhooks", () => {
  const subscription = {
    id: "I-1",
    status: "ACTIVE",
    plan_id: "P-1",
    custom_id: `verbysia,${USER},premium-monthly,regulamin-v3`,
    subscriber: { payer_id: "PAYER1" },
    billing_info: { next_billing_time: "2027-01-26T10:00:00Z" },
  };
  const plan = {
    billing_cycles: [
      { tenure_type: "REGULAR", frequency: { interval_unit: "MONTH", interval_count: 1 } },
    ],
  };
  const sale = {
    id: "SALE1",
    billing_agreement_id: "I-1",
    create_time: "2026-12-26T09:00:00Z",
    amount: { total: "49.00", currency: "PLN" },
  };
  const subscriptionRoutes = (overrides = {}) => ({
    "GET /v1/billing/subscriptions/I-1": { ...subscription, ...overrides },
    "GET /v1/billing/plans/P-1": plan,
  });

  it("refuses a request PayPal does not recognise, or without its headers", async () => {
    const forged = paypal({}, "FAILURE");
    await expect(forged.webhook("PAYMENT.CAPTURE.COMPLETED", {})).rejects.toBeInstanceOf(
      InvalidWebhookError,
    );
    const { provider, calls } = paypal({});
    await expect(provider.parseWebhook(new TextEncoder().encode("{}"), {})).rejects.toBeInstanceOf(
      InvalidWebhookError,
    );
    expect(calls).toHaveLength(0);
  });

  it("hands PayPal the event exactly as received", async () => {
    const { provider, calls } = paypal({});
    const raw = '{ "id":"E1",  "event_type":"X.Y", "resource":{"v":"1.00","n":1.0,"s":"\\u017c"} }';
    await provider.parseWebhook(new TextEncoder().encode(raw), HEADERS);
    const body = calls.find((c) => c.route.includes("verify-webhook"))?.body ?? "";
    expect(body.endsWith(`,"webhook_event":${raw}}`)).toBe(true);
    expect(JSON.parse(body)).toMatchObject({ webhook_id: "WH1", transmission_id: "t-1" });
  });

  it("does not take an outage of PayPal for a forged event", async () => {
    const { webhook } = paypal({
      "POST /v1/notifications/verify-webhook-signature": { status: 503, body: {} },
    });
    await expect(webhook("X.Y", {})).rejects.not.toBeInstanceOf(InvalidWebhookError);
  });

  it("collects an approved order the buyer never came back from", async () => {
    const { webhook, calls } = paypal({
      "POST /v2/checkout/orders/ORDER1/capture": { purchase_units: [] },
    });
    const event = await webhook("CHECKOUT.ORDER.APPROVED", {
      id: "ORDER1",
      purchase_units: [{ custom_id: CUSTOM }],
    });
    expect(event.kind).toBe("ignored");
    expect(calls.at(-1)?.route).toBe("POST /v2/checkout/orders/ORDER1/capture");
  });

  it("reports a completed payment", async () => {
    const { webhook } = paypal({});
    const event = await webhook("PAYMENT.CAPTURE.COMPLETED", {
      id: "CAP1",
      status: "COMPLETED",
      custom_id: CUSTOM,
      amount: { currency_code: "PLN", value: "149.00" },
    });
    expect(event).toEqual({
      kind: "checkout_completed",
      eventId: "WH-EVT",
      userId: USER,
      productId: "course-a1",
      customerRef: null,
      paymentRef: "CAP1",
      amountMinor: 14900,
      currency: "PLN",
      bookOrderId: null,
      subscription: null,
    });
  });

  it("carries a book order from the checkout to the payment", async () => {
    const bookOrderId = "33333333-3333-4333-8333-333333333333";
    const { provider, sent, webhook } = paypal({
      "POST /v2/checkout/orders": {
        id: "ORDER1",
        links: [{ rel: "payer-action", href: "https://www.sandbox.paypal.com/pay" }],
      },
    });
    const books = fakeProduct({ id: "pl-es-books-a1", delivery: "books" });
    await provider.createCheckout({ ...checkout(books), bookOrderId });
    const order = sent("POST /v2/checkout/orders") as { purchase_units: { custom_id: string }[] };
    const custom_id = order.purchase_units[0]?.custom_id ?? "";
    expect(custom_id.length).toBeLessThanOrEqual(127);
    expect(
      await webhook("PAYMENT.CAPTURE.COMPLETED", {
        id: "CAP1",
        status: "COMPLETED",
        custom_id,
        amount: { currency_code: "PLN", value: "149.00" },
      }),
    ).toMatchObject({ kind: "checkout_completed", productId: "pl-es-books-a1", bookOrderId });
  });

  it("ignores payments of other sites on the same PayPal account", async () => {
    const { webhook } = paypal(subscriptionRoutes({ custom_id: undefined }));
    expect((await webhook("PAYMENT.SALE.COMPLETED", sale)).kind).toBe("ignored");
    expect(
      (
        await webhook("PAYMENT.CAPTURE.COMPLETED", {
          id: "CAP2",
          status: "COMPLETED",
          amount: { currency_code: "EUR", value: "5.00" },
        })
      ).kind,
    ).toBe("ignored");
  });

  it("opens access for the period a subscription payment buys", async () => {
    const { webhook } = paypal(subscriptionRoutes());
    expect(await webhook("PAYMENT.SALE.COMPLETED", sale)).toMatchObject({
      kind: "checkout_completed",
      userId: USER,
      productId: "premium-monthly",
      customerRef: "PAYER1",
      paymentRef: "SALE1",
      amountMinor: 4900,
      subscription: {
        ref: "I-1",
        status: "active",
        currentPeriodEnd: new Date("2027-01-26T10:00:00Z"),
        cancelAtPeriodEnd: false,
      },
    });
  });

  it("gives a renewal its full period even if PayPal still shows the old billing date", async () => {
    const { webhook } = paypal(
      subscriptionRoutes({ billing_info: { next_billing_time: "2026-12-26T10:00:00Z" } }),
    );
    const event = await webhook("PAYMENT.SALE.COMPLETED", sale);
    expect(event).toMatchObject({
      subscription: { currentPeriodEnd: new Date("2027-01-26T09:00:00Z") },
    });
  });

  it.each([
    ["BILLING.SUBSCRIPTION.CANCELLED", "active", true],
    ["BILLING.SUBSCRIPTION.SUSPENDED", "past_due", false],
    ["BILLING.SUBSCRIPTION.PAYMENT.FAILED", "past_due", false],
    ["BILLING.SUBSCRIPTION.EXPIRED", "expired", true],
  ])("%s keeps the period already known", async (type, status, cancelAtPeriodEnd) => {
    const { webhook } = paypal({});
    expect(await webhook(type, { id: "I-1" })).toEqual({
      kind: "subscription_changed",
      eventId: "WH-EVT",
      subscriptionRef: "I-1",
      status,
      currentPeriodEnd: null,
      cancelAtPeriodEnd,
    });
  });

  it.each([
    ["REFUNDED", "refunded"],
    ["PARTIALLY_REFUNDED", "ignored"],
  ])("a capture left %s is %s", async (status, kind) => {
    const { webhook } = paypal({
      "GET /v2/payments/captures/CAP1": {
        id: "CAP1",
        status,
        amount: { currency_code: "PLN", value: "149.00" },
      },
    });
    const event = await webhook("PAYMENT.CAPTURE.REFUNDED", {
      id: "REF1",
      links: [{ rel: "up", href: "https://api.sandbox.paypal.com/v2/payments/captures/CAP1" }],
    });
    expect(event.kind).toBe(kind);
  });
});

describe("PayPal subscription cancellation", () => {
  const cancelRoute = "POST /v1/billing/subscriptions/I-1/cancel";
  const notCancellable = {
    status: 422,
    body: { details: [{ issue: "SUBSCRIPTION_STATUS_INVALID" }] },
  };
  const subscription = (status: string) => ({
    status: 200,
    body: { id: "I-1", status, plan_id: "P-1" },
  });

  it("asks PayPal to stop the subscription", async () => {
    const { provider, sent } = paypal({ [cancelRoute]: {} });
    await provider.cancelSubscription("I-1");
    expect(sent(cancelRoute)).toEqual({ reason: "Verbysia account deleted" });
  });

  it.each(["CANCELLED", "EXPIRED"])("accepts one that is already %s", async (status) => {
    const { provider } = paypal({
      [cancelRoute]: notCancellable,
      "GET /v1/billing/subscriptions/I-1": subscription(status),
    });
    await expect(provider.cancelSubscription("I-1")).resolves.toBeUndefined();
  });

  it("accepts one that PayPal does not know", async () => {
    const { provider } = paypal({ [cancelRoute]: { status: 404, body: {} } });
    await expect(provider.cancelSubscription("I-1")).resolves.toBeUndefined();
  });

  it("fails when PayPal refuses and the subscription is still live", async () => {
    const { provider } = paypal({
      [cancelRoute]: notCancellable,
      "GET /v1/billing/subscriptions/I-1": subscription("ACTIVE"),
    });
    await expect(provider.cancelSubscription("I-1")).rejects.toThrow("422");
  });

  it("fails when PayPal is unavailable", async () => {
    const { provider } = paypal({ [cancelRoute]: { status: 503, body: {} } });
    await expect(provider.cancelSubscription("I-1")).rejects.toThrow("503");
  });
});
