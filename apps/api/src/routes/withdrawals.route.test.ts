import { loadEnv } from "@verbysia/config";
import { SELLER_CONTACT_EMAIL } from "@verbysia/contracts";
import type { FastifyInstance } from "fastify";
import { afterEach, describe, expect, it } from "vitest";

import { buildServer } from "../server.js";
import { buildTestDeps } from "../test-support/build-test-deps.js";

const STATEMENT = {
  name: "Ada Nowak",
  email: "ada@example.com",
  order: "Książki A1, 29.12.2026",
  language: "pl",
};

let app: FastifyInstance | undefined;
afterEach(async () => {
  await app?.close();
  app = undefined;
});

function build() {
  const deps = buildTestDeps();
  const server = buildServer(
    loadEnv({
      NODE_ENV: "test",
      APP_BASE_URL: "https://app.example.com",
      AUTH_SESSION_SECRET: "test-secret-value",
    }),
    deps.appDeps,
  );
  app = server;
  const send = (payload: object, headers: Record<string, string> = {}) =>
    server.inject({ method: "POST", url: "/withdrawals", payload, headers });
  return { ...deps, send };
}

describe("POST /withdrawals", () => {
  it("needs no session: tells the seller and acknowledges the statement with its date and time", async () => {
    const { send, emailProvider } = build();

    const response = await send(STATEMENT);

    expect(response.statusCode).toBe(201);
    expect(response.headers["cache-control"]).toBe("private, no-store");
    const body = response.json<{ receivedAt: string; acknowledged: boolean }>();
    expect(body.acknowledged).toBe(true);
    const time = new Intl.DateTimeFormat("pl-PL", {
      dateStyle: "long",
      timeStyle: "long",
      timeZone: "Europe/Warsaw",
    }).format(new Date(body.receivedAt));
    const receipt = emailProvider.findLastSentTo("ada@example.com", "withdrawal-received");
    const notice = emailProvider.findLastSentTo(SELLER_CONTACT_EMAIL, "withdrawal-notice");
    for (const text of ["Ada Nowak", "Książki A1, 29.12.2026", time]) {
      expect(receipt?.text).toContain(text);
      expect(notice?.text).toContain(text.replace(time, "Ada Nowak"));
    }
    expect(notice?.text).toContain("ada@example.com");
  });

  it("acknowledges in Spanish on the Spanish pages", async () => {
    const { send, emailProvider } = build();
    await send({ ...STATEMENT, language: "es" });
    const receipt = emailProvider.findLastSentTo("ada@example.com", "withdrawal-received");
    expect(receipt?.subject).toBe("Hemos recibido tu desistimiento");
  });

  it("answers 503 when the seller could not be told, so the consumer knows to try again", async () => {
    const { send, emailProvider } = build();
    emailProvider.failNext(1);
    expect((await send(STATEMENT)).statusCode).toBe(503);
    expect(emailProvider.findLastSentTo("ada@example.com")).toBeUndefined();
  });

  it("refuses an incomplete statement and one sent from another site", async () => {
    const { send, emailProvider } = build();
    expect((await send({ ...STATEMENT, order: "" })).statusCode).toBe(400);
    expect((await send(STATEMENT, { origin: "https://evil.example" })).statusCode).toBe(403);
    expect(emailProvider.findLastSentTo(SELLER_CONTACT_EMAIL)).toBeUndefined();
  });

  it("limits how many one address can send, since each one emails the address given", async () => {
    const { send } = build();
    const codes: number[] = [];
    for (let i = 0; i < 6; i += 1) codes.push((await send(STATEMENT)).statusCode);
    expect(codes).toEqual([201, 201, 201, 201, 201, 429]);
  });
});
