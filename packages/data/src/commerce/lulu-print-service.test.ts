import { createHmac } from "node:crypto";

import { InvalidWebhookError, type PrintRequest } from "@verbysia/application";
import { describe, expect, it } from "vitest";

import { LuluPrintService } from "./lulu-print-service.js";

const SECRET = "client-secret";
const TOKEN = "POST /auth/realms/glasstree/protocol/openid-connect/token";

/** Lulu's API as a table of `METHOD /path` → [status, body]; records every request. */
function lulu(
  routes: Record<string, [number, unknown]>,
  environment: "sandbox" | "live" = "sandbox",
) {
  const calls: { route: string; host: string; body: string; authorization: string | null }[] = [];
  const all: typeof routes = {
    [TOKEN]: [200, { access_token: "tok", expires_in: 3600 }],
    ...routes,
  };
  const request: typeof fetch = (input, init) => {
    const url = new URL(input);
    const route = `${init?.method ?? "GET"} ${url.pathname}`;
    calls.push({
      route,
      host: url.host,
      body: typeof init?.body === "string" ? init.body : "",
      authorization: new Headers(init?.headers).get("authorization"),
    });
    const found = all[route];
    if (!found) return Promise.reject(new Error(`Unexpected call: ${route}`));
    return Promise.resolve(new Response(JSON.stringify(found[1]), { status: found[0] }));
  };
  const service = new LuluPrintService(
    { environment, clientKey: "key", clientSecret: SECRET, contactEmail: "shop@example.com" },
    request,
  );
  return { service, calls };
}

const job = (name: string, extra: object = {}) => ({
  id: 42,
  status: { name, message: "" },
  ...extra,
});
const order: PrintRequest = {
  orderId: "order-1",
  books: [
    { title: "Podręcznik", interiorUrl: "https://f.example/1", coverUrl: "https://f.example/2" },
    { title: "Zeszyt", interiorUrl: "https://f.example/3", coverUrl: "https://f.example/4" },
  ],
  address: {
    name: "Anna Nowak",
    street1: "ul. Prosta 1/2",
    street2: null,
    city: "Warszawa",
    postcode: "00-001",
    country: "PL",
    phone: "+48 500 100 200",
  },
};

describe("sending an order to Lulu", () => {
  it("orders one copy of each book to the buyer's address", async () => {
    const { service, calls } = lulu({ "POST /print-jobs/": [201, job("CREATED")] });
    expect(await service.createJob(order)).toMatchObject({ id: "42", state: "ordered" });
    expect(calls.map((c) => c.host)).toEqual(["api.sandbox.lulu.com", "api.sandbox.lulu.com"]);
    expect(calls[0]?.authorization).toBe(`Basic ${btoa(`key:${SECRET}`)}`);
    expect(calls[1]?.authorization).toBe("Bearer tok");
    expect(JSON.parse(calls[1]?.body ?? "")).toEqual({
      external_id: "order-1",
      contact_email: "shop@example.com",
      shipping_level: "MAIL",
      shipping_address: {
        name: "Anna Nowak",
        street1: "ul. Prosta 1/2",
        city: "Warszawa",
        postcode: "00-001",
        country_code: "PL",
        phone_number: "+48 500 100 200",
        email: "shop@example.com",
      },
      line_items: order.books.map((book, i) => ({
        external_id: `order-1-${String(i + 1)}`,
        title: book.title,
        quantity: 1,
        printable_normalization: {
          pod_package_id: "0827X1169.BW.STD.PB.060UW444.MXX",
          interior: { source_url: book.interiorUrl },
          cover: { source_url: book.coverUrl },
        },
      })),
    });
  });

  // Lulu refuses an address in Spain without its province, and does not ask for one in Poland.
  it("adds the province to an address in Spain", async () => {
    const { service, calls } = lulu({ "POST /print-jobs/": [201, job("CREATED")] });
    const address = { ...order.address, city: "Getafe", postcode: "28904", country: "ES" as const };
    await service.createJob({ ...order, address });
    expect(JSON.parse(calls[1]?.body ?? "")).toMatchObject({
      shipping_address: { country_code: "ES", state_code: "M", postcode: "28904" },
    });
  });

  it("says why Lulu refused, without repeating the private file links", async () => {
    const { service } = lulu({
      "POST /print-jobs/": [400, { cover: "Cannot read https://f.example/2?X-Amz-Signature=abc" }],
    });
    const error = await service.createJob(order).catch((e: unknown) => (e as Error).message);
    expect(error).toContain("Lulu answered 400 to /print-jobs/");
    expect(error).toContain("Cannot read [link]");
    expect(error).not.toContain("Signature");
  });

  it("uses the real printer only in live mode, and signs in once for many calls", async () => {
    const { service, calls } = lulu({ "GET /print-jobs/42/": [200, job("UNPAID")] }, "live");
    await service.getJob("42");
    await service.getJob("42");
    expect(calls.every((c) => c.host === "api.lulu.com")).toBe(true);
    expect(calls.filter((c) => c.route === TOKEN)).toHaveLength(1);
  });

  it("finds the job of an order, if it is still going to be printed", async () => {
    const find = async (results: object[]) => {
      const { service } = lulu({ "GET /print-jobs/": [200, { results }] });
      return (await service.findJob("order-1"))?.id ?? null;
    };
    expect(await find([job("CREATED", { external_id: "order-1" })])).toBe("42");
    expect(await find([job("CREATED", { external_id: "order-12" })])).toBeNull();
    expect(await find([job("CANCELED", { external_id: "order-1" })])).toBeNull();
    expect(await find([])).toBeNull();
  });

  it("cancels a job", async () => {
    const { service, calls } = lulu({ "PUT /print-jobs/42/status/": [200, { name: "CANCELED" }] });
    await service.cancelJob("42");
    expect(calls.at(-1)?.body).toBe('{"name":"CANCELED"}');
  });
});

describe("a job's state", () => {
  it.each([
    ["CREATED", "ordered"],
    ["UNPAID", "ordered"],
    ["PRODUCTION_DELAYED", "ordered"],
    ["IN_PRODUCTION", "in_production"],
    ["SHIPPED", "shipped"],
    ["DELIVERED", "shipped"],
    ["REJECTED", "rejected"],
    ["CANCELED", "cancelled"],
    ["SOMETHING_NEW", "error"],
  ])("reads %s as %s", async (name, state) => {
    const { service } = lulu({ "GET /print-jobs/42/": [200, job(name)] });
    expect(await service.getJob("42")).toMatchObject({ state });
  });

  const parcel = { tracking_id: "TR1", tracking_urls: ["https://carrier.example/TR1"] };
  it.each([
    ["the books", job("SHIPPED", { line_items: [{}, parcel] })],
    [
      "the status",
      { id: 42, status: { name: "SHIPPED", line_item_statuses: [{ messages: parcel }] } },
    ],
  ])("finds the tracking number in %s", async (_where, body) => {
    const { service } = lulu({ "GET /print-jobs/42/": [200, body] });
    expect(await service.getJob("42")).toMatchObject({
      trackingId: "TR1",
      trackingUrl: "https://carrier.example/TR1",
    });
  });

  it("drops a tracking address that is not a web address", async () => {
    const bad = { tracking_id: "TR1", tracking_urls: ["javascript:alert(1)"] };
    const { service } = lulu({
      "GET /print-jobs/42/": [200, job("SHIPPED", { line_items: [bad] })],
    });
    expect((await service.getJob("42")).trackingUrl).toBeNull();
  });
});

describe("Lulu's notifications", () => {
  const body = new TextEncoder().encode(
    JSON.stringify({ topic: "PRINT_JOB_STATUS_CHANGED", data: job("SHIPPED") }),
  );
  const sign = (encoding: "hex" | "base64", secret = SECRET) =>
    createHmac("sha256", secret).update(body).digest(encoding);

  it.each(["hex", "base64"] as const)("accepts a genuine one signed in %s", (encoding) => {
    const { service } = lulu({});
    expect(service.jobOfWebhook(body, { "lulu-hmac-sha256": sign(encoding) })).toBe("42");
  });

  it.each([
    ["no signature", {}],
    ["another secret", { "lulu-hmac-sha256": sign("hex", "guess") }],
    ["a truncated signature", { "lulu-hmac-sha256": sign("hex").slice(0, 32) }],
  ])("refuses %s", (_what, headers) => {
    expect(() => lulu({}).service.jobOfWebhook(body, headers)).toThrow(InvalidWebhookError);
  });

  it("subscribes once, and switches a disabled subscription back on", async () => {
    const url = "https://www.verbysia.com/webhooks/lulu";
    const hooks = (results: object[]) => ({
      "GET /webhooks/": [200, { results }] as [number, unknown],
    });

    const fresh = lulu({ ...hooks([]), "POST /webhooks/": [201, {}] });
    await fresh.service.subscribe(url);
    expect(JSON.parse(fresh.calls.at(-1)?.body ?? "")).toEqual({
      topics: ["PRINT_JOB_STATUS_CHANGED"],
      url,
    });

    const active = lulu(hooks([{ id: "h1", url, is_active: true }]));
    await active.service.subscribe(url);
    expect(active.calls.at(-1)?.route).toBe("GET /webhooks/");

    const disabled = lulu({
      ...hooks([{ id: "h1", url, is_active: false }]),
      "PATCH /webhooks/h1/": [200, {}],
    });
    await disabled.service.subscribe(url);
    expect(disabled.calls.at(-1)).toMatchObject({
      route: "PATCH /webhooks/h1/",
      body: '{"is_active":true}',
    });
  });
});
