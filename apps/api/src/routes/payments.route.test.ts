import { randomUUID } from "node:crypto";

import { fakeProduct } from "@verbysia/application/testing";
import { loadEnv } from "@verbysia/config";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";

import { SESSION_COOKIE_NAME } from "../constants/session-cookie.js";
import { buildServer } from "../server.js";
import { buildTestDeps } from "../test-support/build-test-deps.js";

const APP_BASE_URL = "https://app.example.com";
const PASSWORD = "correct-password";
const NOW = new Date("2026-01-01T00:00:00.000Z");
const FUTURE = new Date("2026-02-01T00:00:00.000Z");

let app: FastifyInstance | undefined;
afterEach(async () => {
  await app?.close();
  app = undefined;
});

function build() {
  const testDeps = buildTestDeps(NOW);
  testDeps.commerce.productsById.set("course-a1", fakeProduct({ providerPriceId: "price_a1" }));
  testDeps.commerce.productsById.set(
    "premium-monthly",
    fakeProduct({
      id: "premium-monthly",
      licenceKind: "PREMIUM_MONTHLY",
      billing: "monthly",
      priceMinor: 4900,
      providerPriceId: "price_pm",
    }),
  );
  app = buildServer(
    loadEnv({ NODE_ENV: "test", APP_BASE_URL, AUTH_SESSION_SECRET: "test-secret-value" }),
    testDeps.appDeps,
  );
  return { app, ...testDeps };
}
type Built = ReturnType<typeof build>;

async function signIn(
  built: Built,
  role: "STUDENT" | "ADMIN" = "STUDENT",
  email = "buyer@example.com",
) {
  const user = built.userRepository.seed(role, {
    id: randomUUID(),
    email,
    normalizedEmail: email,
    passwordHash: await built.passwordHasher.hash(PASSWORD),
    emailVerified: true,
  });
  built.commerce.userRows.push({ id: user.id, email, role, emailVerified: true, createdAt: NOW });
  const response = await built.app.inject({
    method: "POST",
    url: "/auth/login",
    payload: { email, password: PASSWORD },
  });
  const cookie = response.cookies.find((c) => c.name === SESSION_COOKIE_NAME)?.value ?? "";
  return { userId: user.id, cookies: { [SESSION_COOKIE_NAME]: cookie } };
}

function webhook(built: Built, body = "{}") {
  return built.app.inject({
    method: "POST",
    url: "/webhooks/stripe",
    headers: { "content-type": "application/json", "stripe-signature": "t=1,v1=fake" },
    payload: body,
  });
}

describe("checkout", () => {
  it("returns the hosted checkout URL for the session's user", async () => {
    const built = build();
    const { userId, cookies } = await signIn(built);
    const response = await built.app.inject({
      method: "POST",
      url: "/checkout",
      headers: { origin: APP_BASE_URL },
      cookies,
      payload: { productId: "course-a1", acceptTerms: true, startDeliveryNow: true },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ url: "https://checkout.example/course-a1" });
    expect(built.paymentProvider.checkouts[0]).toMatchObject({
      userId,
      email: "buyer@example.com",
    });
    expect(built.paymentProvider.checkouts[0]?.successUrl).toBe(`${APP_BASE_URL}/zakup/sukces`);
  });

  it("refuses a checkout without both consents (terms and immediate delivery)", async () => {
    const built = build();
    const { cookies } = await signIn(built);
    const send = (payload: Record<string, unknown>) =>
      built.app.inject({
        method: "POST",
        url: "/checkout",
        headers: { origin: APP_BASE_URL },
        cookies,
        payload,
      });

    expect((await send({ productId: "course-a1" })).statusCode).toBe(400);
    expect((await send({ productId: "course-a1", acceptTerms: true })).statusCode).toBe(400);
    expect(
      (await send({ productId: "course-a1", acceptTerms: true, startDeliveryNow: false }))
        .statusCode,
    ).toBe(400);
    expect(built.paymentProvider.checkouts).toHaveLength(0);
  });

  it("records which terms version was accepted with the checkout", async () => {
    const built = build();
    const { cookies } = await signIn(built);
    await built.app.inject({
      method: "POST",
      url: "/checkout",
      headers: { origin: APP_BASE_URL },
      cookies,
      payload: { productId: "course-a1", acceptTerms: true, startDeliveryNow: true },
    });

    expect(built.paymentProvider.checkouts[0]?.termsVersion).toBe("regulamin-v4");
  });

  it("refuses anonymous callers, other origins and products already owned", async () => {
    const built = build();
    const { userId, cookies } = await signIn(built);
    await built.commerce.licences.grant({
      userId,
      courseId: "es-pl",
      kind: "COURSE_A1",
      startsAt: NOW,
      endsAt: null,
      source: "admin",
      sourceId: null,
      note: null,
      createdAt: NOW,
    });
    const send = (headers: Record<string, string>, withCookies: boolean) =>
      built.app.inject({
        method: "POST",
        url: "/checkout",
        headers,
        ...(withCookies ? { cookies } : {}),
        payload: { productId: "course-a1", acceptTerms: true, startDeliveryNow: true },
      });

    expect((await send({ origin: APP_BASE_URL }, false)).statusCode).toBe(401);
    expect((await send({ origin: "https://evil.example" }, true)).statusCode).toBe(403);
    expect((await send({ origin: APP_BASE_URL }, true)).statusCode).toBe(409);
  });
});

describe("paying with PayPal", () => {
  const pay = (built: Built, cookies: Record<string, string>, payload: Record<string, unknown>) =>
    built.app.inject({
      method: "POST",
      url: "/checkout",
      headers: { origin: APP_BASE_URL },
      cookies,
      payload: { acceptTerms: true, startDeliveryNow: true, ...payload },
    });

  it("uses the provider the learner chose, and lists what each product offers", async () => {
    const built = build();
    const { cookies } = await signIn(built);
    const response = await pay(built, cookies, { productId: "course-a1", method: "paypal" });

    expect(response.statusCode).toBe(200);
    expect(built.paypalProvider.checkouts).toHaveLength(1);
    expect(built.paymentProvider.checkouts).toHaveLength(0);

    const { products } = (await built.app.inject({ url: "/products" })).json<{
      products: { id: string; paymentMethods: string[] }[];
    }>();
    expect(products.map((p) => [p.id, p.paymentMethods])).toEqual([
      ["course-a1", ["stripe", "paypal"]],
      // No PayPal plan yet: a subscription can only be paid by card.
      ["premium-monthly", ["stripe"]],
    ]);
  });

  it("refuses PayPal for a subscription without a plan, and unknown methods", async () => {
    const built = build();
    const { cookies } = await signIn(built);
    const status = async (method: string) =>
      (await pay(built, cookies, { productId: "premium-monthly", method })).statusCode;
    expect(await status("paypal")).toBe(404);
    expect(await status("cash")).toBe(400);
  });

  it("collects only the learner's own approved order, and grants nothing by itself", async () => {
    const built = build();
    const { userId, cookies } = await signIn(built);
    built.paypalProvider.approvedCheckouts.set("MINE", userId);
    built.paypalProvider.approvedCheckouts.set("OTHER", "someone-else");
    const confirm = (orderId: string, origin = APP_BASE_URL, withCookies = true) =>
      built.app.inject({
        method: "POST",
        url: "/checkout/paypal/confirm",
        headers: { origin },
        ...(withCookies ? { cookies } : {}),
        payload: { orderId },
      });

    expect((await confirm("MINE")).json()).toEqual({ status: "captured" });
    expect((await confirm("OTHER")).statusCode).toBe(404);
    expect((await confirm("../secret")).statusCode).toBe(400);
    expect((await confirm("MINE", "https://evil.example")).statusCode).toBe(403);
    expect((await confirm("MINE", APP_BASE_URL, false)).statusCode).toBe(401);
    expect(built.commerce.licenceRows).toHaveLength(0);
  });

  it("grants access from PayPal's own webhook, kept apart from Stripe's", async () => {
    const built = build();
    const { userId } = await signIn(built);
    built.paypalProvider.nextEvent = {
      kind: "checkout_completed",
      eventId: "WH-1",
      userId,
      productId: "course-a1",
      customerRef: null,
      paymentRef: "CAP1",
      amountMinor: 14900,
      currency: "PLN",
      bookOrderId: null,
      subscription: null,
    };
    const send = (url: string) =>
      built.app.inject({
        method: "POST",
        url,
        headers: { "content-type": "application/json" },
        payload: "{}",
      });

    expect((await send("/webhooks/stripe")).statusCode).toBe(400);
    expect((await send("/webhooks/paypal")).statusCode).toBe(200);
    expect(built.commerce.licenceRows).toMatchObject([{ userId, kind: "COURSE_A1" }]);
    expect(built.paymentLedger.purchaseRows).toMatchObject([
      { provider: "paypal", providerRef: "CAP1" },
    ]);
  });

  it("opens the page of the provider the learner paid through", async () => {
    const built = build();
    const { userId, cookies } = await signIn(built);
    const portal = (payload?: Record<string, unknown>) =>
      built.app.inject({
        method: "POST",
        url: "/billing/portal",
        headers: { origin: APP_BASE_URL },
        cookies,
        ...(payload ? { payload } : {}),
      });
    expect((await portal()).statusCode).toBe(404);
    await built.paymentLedger.saveCustomerRef(userId, "paypal", "PAYER1");
    expect((await portal()).json()).toEqual({ url: "https://billing.example/PAYER1" });
    expect((await portal({ method: "stripe" })).statusCode).toBe(404);
  });
});

describe("Stripe webhook", () => {
  it("refuses a request whose signature does not verify", async () => {
    const built = build();
    expect((await webhook(built, "bad-signature")).statusCode).toBe(400);
  });

  it("grants the course licence once for a paid checkout, even when the event is redelivered", async () => {
    const built = build();
    const { userId } = await signIn(built);
    built.paymentProvider.nextEvent = {
      kind: "checkout_completed",
      eventId: "evt_1",
      userId,
      productId: "course-a1",
      customerRef: "cus_1",
      paymentRef: "pi_1",
      amountMinor: 14900,
      currency: "PLN",
      bookOrderId: null,
      subscription: null,
    };

    expect((await webhook(built)).statusCode).toBe(200);
    expect((await webhook(built)).statusCode).toBe(200);

    const licences = built.commerce.licenceRows.filter((l) => l.userId === userId);
    expect(licences).toHaveLength(1);
    expect(licences[0]).toMatchObject({ kind: "COURSE_A1", endsAt: null, source: "purchase" });
    expect(built.paymentLedger.purchaseRows).toHaveLength(1);
  });

  it("follows a subscription: grants Premium to the period end, extends it, and ends it on cancellation", async () => {
    const built = build();
    const { userId } = await signIn(built);
    built.paymentProvider.nextEvent = {
      kind: "checkout_completed",
      eventId: "evt_sub_1",
      userId,
      productId: "premium-monthly",
      customerRef: "cus_2",
      paymentRef: "cs_2",
      amountMinor: 4900,
      currency: "PLN",
      bookOrderId: null,
      subscription: {
        ref: "sub_1",
        status: "active",
        currentPeriodEnd: FUTURE,
        cancelAtPeriodEnd: false,
      },
    };
    await webhook(built);
    const licence = built.commerce.licenceRows.find((l) => l.userId === userId);
    expect(licence?.kind).toBe("PREMIUM_MONTHLY");
    expect(licence?.endsAt?.getTime()).toBeGreaterThan(FUTURE.getTime());

    const renewed = new Date("2026-03-01T00:00:00.000Z");
    built.paymentProvider.nextEvent = {
      kind: "subscription_changed",
      eventId: "evt_sub_2",
      subscriptionRef: "sub_1",
      status: "active",
      currentPeriodEnd: renewed,
      cancelAtPeriodEnd: false,
    };
    await webhook(built);
    expect(licence?.endsAt?.getTime()).toBeGreaterThan(renewed.getTime());

    built.paymentProvider.nextEvent = {
      kind: "subscription_changed",
      eventId: "evt_sub_3",
      subscriptionRef: "sub_1",
      status: "cancelled",
      currentPeriodEnd: renewed,
      cancelAtPeriodEnd: false,
    };
    await webhook(built);
    expect(licence?.endsAt).toEqual(NOW);
  });

  it("revokes the licence of a refunded purchase", async () => {
    const built = build();
    const { userId } = await signIn(built);
    built.paymentProvider.nextEvent = {
      kind: "checkout_completed",
      eventId: "evt_a",
      userId,
      productId: "course-a1",
      customerRef: "cus_3",
      paymentRef: "pi_3",
      amountMinor: 14900,
      currency: "PLN",
      bookOrderId: null,
      subscription: null,
    };
    await webhook(built);
    built.paymentProvider.nextEvent = { kind: "refunded", eventId: "evt_b", paymentRef: "pi_3" };
    await webhook(built);

    expect(built.commerce.licenceRows.find((l) => l.userId === userId)?.revokedAt).toEqual(NOW);
    expect(built.paymentLedger.purchaseRows[0]?.status).toBe("refunded");
  });
});

describe("admin sync with the payment provider", () => {
  it("creates provider prices for active products that have none, and audits it", async () => {
    const built = build();
    built.commerce.productsById.set("course-a1", fakeProduct({ providerPriceId: null }));
    const admin = await signIn(built, "ADMIN", "admin@example.com");
    const response = await built.app.inject({
      method: "POST",
      url: "/admin/products/sync-provider",
      headers: { origin: APP_BASE_URL },
      cookies: admin.cookies,
    });

    expect(response.json()).toEqual({ synced: ["course-a1", "premium-monthly"] });
    expect(built.paymentProvider.pricedProducts).toEqual(["course-a1"]);
    expect(built.commerce.productsById.get("course-a1")?.providerPriceId).toBe("price_course-a1");
    expect(built.commerce.auditRows.map((e) => e.action)).toContain(
      "products.synced_with_provider",
    );
  });

  it("creates a PayPal plan only for subscriptions", async () => {
    const built = build();
    const admin = await signIn(built, "ADMIN", "admin@example.com");
    const response = await built.app.inject({
      method: "POST",
      url: "/admin/products/sync-provider",
      headers: { origin: APP_BASE_URL },
      cookies: admin.cookies,
    });
    expect(response.json()).toEqual({ synced: ["premium-monthly"] });
    expect(built.paypalProvider.pricedProducts).toEqual(["premium-monthly"]);
    expect(built.paymentProvider.pricedProducts).toEqual([]);
  });

  it("drops the old price ids when the price changes, so nobody is charged the old price", async () => {
    const built = build();
    const admin = await signIn(built, "ADMIN", "admin@example.com");
    const save = (payload: Record<string, unknown>) =>
      built.app.inject({
        method: "PATCH",
        url: "/admin/products/premium-monthly",
        headers: { origin: APP_BASE_URL },
        cookies: admin.cookies,
        payload,
      });
    // The panel sends every field; an unchanged id counts as untouched.
    const same = { providerPriceId: "price_pm", paypalPlanId: null };
    expect((await save({ ...same, priceMinor: 4900 })).json()).toMatchObject({
      providerPriceId: "price_pm",
    });
    expect((await save({ ...same, priceMinor: 5900 })).json()).toMatchObject({
      priceMinor: 5900,
      providerPriceId: null,
    });
  });
});
