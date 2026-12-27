import { readFileSync } from "node:fs";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import type { PgliteTestDb } from "../db/test-support/pglite-test-db.js";
import { createVerbysiaTestDb } from "../memory/db/test-support/create-test-db.js";
import { createCommerceRepositories, type CommerceRepositories } from "./commerce.repository.js";
import type { CommerceDb } from "./db/client.js";

const read = <T>(path: string) =>
  JSON.parse(readFileSync(new URL(`../../../../content/${path}`, import.meta.url), "utf8")) as T;

const now = new Date("2026-11-21T10:00:00.000Z");

let testDb: PgliteTestDb;
let repos: CommerceRepositories;
let userId: string;

beforeAll(async () => {
  testDb = await createVerbysiaTestDb();
  repos = createCommerceRepositories(testDb.as<CommerceDb>());
});
afterAll(async () => testDb.close());
beforeEach(async () => {
  await testDb.reset();
  userId = await testDb.seedUser("buyer@example.com");
});

describe("commerce repositories", () => {
  it("ships each course's catalogue: Premium and every level, all on sale", async () => {
    const products = (await repos.products.list()).filter((p) => p.delivery === "digital");

    expect(products.map((p) => [p.courseId, p.id, p.status, p.currency])).toEqual([
      ["es-pl", "premium-monthly", "active", "PLN"],
      ["es-pl", "premium-yearly", "active", "PLN"],
      ["es-pl", "course-a1", "active", "PLN"],
      ["es-pl", "course-a2", "active", "PLN"],
      ["es-pl", "course-b1", "active", "PLN"],
      ["es-pl", "course-b2", "active", "PLN"],
      ["es-pl", "course-c1", "active", "PLN"],
      ["es-pl", "course-c2", "active", "PLN"],
      ["pl-es", "pl-es-premium-monthly", "active", "EUR"],
      ["pl-es", "pl-es-premium-yearly", "active", "EUR"],
      ["pl-es", "pl-es-course-a1", "active", "EUR"],
      ["pl-es", "pl-es-course-a2", "active", "EUR"],
      ["pl-es", "pl-es-course-b1", "active", "EUR"],
      ["pl-es", "pl-es-course-b2", "active", "EUR"],
      ["pl-es", "pl-es-course-c1", "active", "EUR"],
      ["pl-es", "pl-es-course-c2", "active", "EUR"],
    ]);
    expect(products.every((p) => p.providerPriceId === null)).toBe(true);
  });

  it("prepares books and a pack for every level, on sale only once an administrator says so", async () => {
    const printed = (await repos.products.list()).filter((p) => p.delivery !== "digital");
    expect(printed).toHaveLength(24);
    for (const courseId of ["es-pl", "pl-es"])
      for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"])
        expect(
          printed
            .filter((p) => p.courseId === courseId && p.licenceKind === `COURSE_${level}`)
            .map((p) => [p.delivery, p.status, p.namePl.includes(level)]),
        ).toEqual([
          ["books", "draft", true],
          ["pack", "draft", true],
        ]);
  });

  it("sells exactly the levels students can open: a level's product is active only once it is published", async () => {
    const products = await repos.products.list();
    for (const { id, language } of read<{ courses: { id: string; language: string }[] }>(
      "courses.json",
    ).courses) {
      const { levels } = read<{ levels: { id: string; status: string }[] }>(
        `languages/${language}/language.json`,
      );
      for (const level of levels) {
        const product = products.find(
          (p) =>
            p.delivery === "digital" &&
            p.courseId === id &&
            p.licenceKind === `COURSE_${level.id.toUpperCase()}`,
        );
        expect(product?.status, `${id} ${level.id}`).toBe(
          level.status === "available" ? "active" : "draft",
        );
      }
    }
  });

  it("updates a product's price and status", async () => {
    const updated = await repos.products.update("course-a1", { priceMinor: 12900 }, now);

    expect(updated).toMatchObject({ priceMinor: 12900, updatedAt: now });
    expect(await repos.products.update("missing", { priceMinor: 1 }, now)).toBeNull();
  });

  it("grants and revokes licences, keeping the first revocation time", async () => {
    const licence = await repos.licences.grant({
      userId,
      courseId: "es-pl",
      kind: "COURSE_A1",
      startsAt: now,
      endsAt: null,
      source: "admin",
      sourceId: null,
      note: "test",
      createdAt: now,
    });
    const revoked = await repos.licences.revoke(licence.id, now);
    const again = await repos.licences.revoke(licence.id, new Date("2027-01-01T00:00:00.000Z"));

    expect(revoked?.revokedAt).toEqual(now);
    expect(again?.revokedAt).toEqual(now);
    expect(await repos.licences.listByUser(userId)).toHaveLength(1);
  });

  it("searches users by email literally (LIKE metacharacters are escaped)", async () => {
    await testDb.seedUser("ana_lopez@example.com");

    expect((await repos.users.search("buyer", 10, 0)).users.map((u) => u.email)).toEqual([
      "buyer@example.com",
    ]);
    expect((await repos.users.search("%", 10, 0)).total).toBe(0);
    expect((await repos.users.search("", 10, 0)).total).toBe(2);
  });

  it("appends to the admin audit log", async () => {
    await repos.audit.record({
      actorUserId: userId,
      action: "licence.granted",
      targetType: "user",
      targetId: userId,
      details: { kind: "COURSE_A1" },
      createdAt: now,
    });

    expect(await repos.audit.listRecent(10)).toMatchObject([{ action: "licence.granted" }]);
  });
});
