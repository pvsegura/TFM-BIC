import { describe, expect, it } from "vitest";

import { withdrawalRequestSchema } from "./withdrawal.schema.js";

const VALID = {
  name: "Ada Nowak",
  email: "ada@example.com",
  order: "Książki A1, 29.12.2026",
  language: "pl",
};

describe("withdrawalRequestSchema", () => {
  it("accepts a name, an email and the order, trimmed", () => {
    expect(withdrawalRequestSchema.parse({ ...VALID, name: "  Ada Nowak " })).toEqual(VALID);
  });

  it.each([
    ["an empty name", { name: " " }],
    ["an email that is not one", { email: "ada" }],
    ["an empty order", { order: "" }],
    ["a second line", { order: "A1\nBcc: someone" }],
    ["a web address", { order: "see https://evil.example" }],
    ["a web address without a scheme", { name: "www.evil.example" }],
    ["an unknown language", { language: "de" }],
    ["a reason, which must not be asked for", { reason: "too hard" }],
  ])("refuses %s", (_case, change) => {
    expect(withdrawalRequestSchema.safeParse({ ...VALID, ...change }).success).toBe(false);
  });
});
