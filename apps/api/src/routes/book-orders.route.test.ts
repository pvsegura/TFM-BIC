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
const ADDRESS = {
  name: "Anna Nowak",
  street1: "ul. Prosta 1/2",
  street2: null,
  city: "Warszawa",
  postcode: "00-001",
  country: "PL",
  phone: "+48 500 100 200",
};

let app: FastifyInstance | undefined;
afterEach(async () => {
  await app?.close();
  app = undefined;
});

function build(change: (deps: ReturnType<typeof buildTestDeps>) => void = () => undefined) {
  const testDeps = buildTestDeps();
  const printed = { priceMinor: 16900, providerPriceId: "price" };
  testDeps.commerce.productsById.set(
    "books-a1",
    fakeProduct({ id: "books-a1", courseId: "pl-en", delivery: "books", ...printed }),
  );
  testDeps.commerce.productsById.set(
    "pack-a1",
    fakeProduct({ id: "pack-a1", courseId: "pl-en", delivery: "pack", ...printed }),
  );
  change(testDeps);
  const server = buildServer(
    loadEnv({ NODE_ENV: "test", APP_BASE_URL, AUTH_SESSION_SECRET: "test-secret-value" }),
    testDeps.appDeps,
  );
  app = server;
  const signIn = async (role: "STUDENT" | "ADMIN" = "STUDENT") => {
    const email = `${role.toLowerCase()}-${randomUUID()}@example.com`;
    const user = testDeps.userRepository.seed(role, {
      id: randomUUID(),
      email,
      normalizedEmail: email,
      passwordHash: await testDeps.passwordHasher.hash(PASSWORD),
      emailVerified: true,
    });
    const login = await server.inject({
      method: "POST",
      url: "/auth/login",
      payload: { email, password: PASSWORD },
    });
    const session = login.cookies.find((c) => c.name === SESSION_COOKIE_NAME)?.value ?? "";
    const call = (
      method: "GET" | "POST",
      url: string,
      payload?: object,
      origin: string = APP_BASE_URL,
    ) =>
      server.inject({
        method,
        url,
        headers: { origin },
        cookies: { [SESSION_COOKIE_NAME]: session },
        ...(payload ? { payload } : {}),
      });
    return { userId: user.id, call };
  };
  const webhook = (path: string, payload: string) =>
    server.inject({
      method: "POST",
      url: path,
      headers: { "content-type": "application/json" },
      payload,
    });
  /** The learner orders and pays; returns the order's id. */
  const buy = async (buyer: Awaited<ReturnType<typeof signIn>>, productId = "books-a1") => {
    const started = await buyer.call("POST", "/book-orders", request({ productId }));
    expect(started.statusCode).toBe(200);
    const bookOrderId = testDeps.paymentProvider.checkouts.at(-1)?.bookOrderId ?? "";
    testDeps.paymentProvider.nextEvent = {
      kind: "checkout_completed",
      eventId: `evt_${bookOrderId}`,
      userId: buyer.userId,
      productId,
      customerRef: null,
      paymentRef: `pi_${bookOrderId}`,
      amountMinor: 16900,
      currency: "PLN",
      bookOrderId,
      subscription: null,
    };
    expect((await webhook("/webhooks/stripe", "{}")).statusCode).toBe(200);
    return bookOrderId;
  };
  return { ...testDeps, signIn, webhook, buy };
}

const request = (overrides: object = {}) => ({
  productId: "books-a1",
  acceptTerms: true,
  startDeliveryNow: true,
  method: "stripe",
  address: ADDRESS,
  ...overrides,
});

describe("POST /book-orders", () => {
  it("refuses incomplete addresses, missing consents and other sites", async () => {
    const t = build();
    const { call } = await t.signIn();
    for (const wrong of [
      { acceptTerms: false },
      { address: { ...ADDRESS, postcode: "28001" } },
      { address: { ...ADDRESS, country: "DE" } },
      { address: { ...ADDRESS, phone: "123" } },
      { address: { ...ADDRESS, street1: "x".repeat(31) } },
      { address: { ...ADDRESS, name: "<b>Anna</b>" } },
      { productId: "pack-a1", startDeliveryNow: false },
    ])
      expect((await call("POST", "/book-orders", request(wrong))).statusCode).toBe(400);
    expect((await call("POST", "/book-orders", request(), "https://evil.example")).statusCode).toBe(
      403,
    );
    expect(t.commerce.bookOrderRows).toHaveLength(0);
  });

  it("answers 503 while printing is not configured, and still serves the price list", async () => {
    const t = build((deps) => {
      deps.appDeps.commerce.printer = null;
    });
    const { call } = await t.signIn();
    expect((await call("POST", "/book-orders", request())).statusCode).toBe(503);
    const { products } = (await call("GET", "/products")).json<{
      products: { id: string; purchasable: boolean }[];
    }>();
    expect(products.find((p) => p.id === "books-a1")?.purchasable).toBe(false);
    expect((await t.webhook("/webhooks/lulu", "job-1")).statusCode).toBe(404);
  });
});

describe("a learner's books", () => {
  it("shows a paid order to its buyer only, without internal details", async () => {
    const t = build();
    const buyer = await t.signIn();
    const other = await t.signIn();
    const orderId = await t.buy(buyer);
    expect((await buyer.call("GET", "/me/books")).json()).toEqual({
      orders: [
        {
          id: orderId,
          status: "ordered",
          productName: "Kurs hiszpańskiego A1",
          trackingId: null,
          trackingUrl: null,
          createdAt: "2026-01-01T00:00:00.000Z",
          updatedAt: "2026-01-01T00:00:00.000Z",
        },
      ],
      downloads: [],
    });
    expect((await other.call("GET", "/me/books")).json()).toEqual({ orders: [], downloads: [] });
  });

  it("gives the PDFs to a pack's buyer and to nobody else", async () => {
    const t = build();
    const [paper, pack] = [await t.signIn(), await t.signIn()];
    await t.buy(paper, "books-a1");
    await t.buy(pack, "pack-a1");
    const file = { courseId: "pl-en", levelId: "a1", part: "podrecznik" };
    expect((await paper.call("POST", "/me/books/download", file)).statusCode).toBe(403);
    expect((await pack.call("POST", "/me/books/download", file)).json()).toEqual({
      url: "https://files.example/pl-en/a1/podrecznik-digital.pdf?expires=300",
    });
    expect((await pack.call("GET", "/me/books")).json()).toMatchObject({
      downloads: [{ courseId: "pl-en", levelId: "a1" }],
    });
    expect(
      (await pack.call("POST", "/me/books/download", { ...file, part: "../secret" })).statusCode,
    ).toBe(400);
  });
});

describe("the administrator's orders", () => {
  it("lists them with the address and sends a refused one again", async () => {
    const t = build();
    const [buyer, admin] = [await t.signIn(), await t.signIn("ADMIN")];
    t.printService.refusal = new Error("Lulu answered 400");
    const orderId = await t.buy(buyer);
    expect((await buyer.call("GET", "/admin/book-orders")).statusCode).toBe(403);
    expect((await admin.call("GET", "/admin/book-orders")).json()).toMatchObject({
      printingEnabled: true,
      orders: [{ id: orderId, status: "paid", problem: "Lulu answered 400", address: ADDRESS }],
    });
    t.printService.refusal = null;
    const print = () => admin.call("POST", `/admin/book-orders/${orderId}/print`);
    expect((await print()).json()).toMatchObject({ status: "ordered", printJobId: "job-1" });
    expect((await print()).statusCode).toBe(409);
  });

  it("connects the printer's notifications to the configured address", async () => {
    const t = build();
    const admin = await t.signIn("ADMIN");
    const response = await admin.call("POST", "/admin/book-orders/connect-printer");
    expect(response.json()).toEqual({ connected: true });
    expect(t.printService.subscriptions).toEqual([`${APP_BASE_URL}/webhooks/lulu`]);
  });
});

describe("POST /webhooks/lulu", () => {
  it("refuses a forged notification and follows a genuine one", async () => {
    const t = build();
    const buyer = await t.signIn();
    await t.buy(buyer);
    t.printService.report = {
      state: "shipped",
      message: null,
      trackingId: "TR1",
      trackingUrl: "https://carrier.example/TR1",
    };
    expect((await t.webhook("/webhooks/lulu", "bad-signature")).statusCode).toBe(400);
    expect((await t.webhook("/webhooks/lulu", "job-1")).statusCode).toBe(200);
    expect((await buyer.call("GET", "/me/books")).json()).toMatchObject({
      orders: [
        { status: "shipped", trackingId: "TR1", trackingUrl: "https://carrier.example/TR1" },
      ],
    });
  });
});
